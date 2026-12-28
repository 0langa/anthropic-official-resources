---
title: Organization
url: https://platform.claude.com/docs/en/api/go/organization
---

# Organization

## Get Current Organization

`client.Organization.Get(ctx) (*OrganizationInfo, error)`

**GET** `/v1/organizations/me`

Retrieve information about the organization associated with the authenticated API key.

### Returns

- `type OrganizationInfo`

  - `Type Organization`

    Object type.

    For Organizations, this is always `"organization"`.

    default: organization

  - `ID string`

    ID of the Organization.

    format: uuid

  - `Name string`

    Name of the Organization.

### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	organizationInfo, err := client.Organization.Get(context.TODO())
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", organizationInfo.ID)
}
```

#### Response (200)

```json
{
  "id": "12345678-1234-5678-1234-567812345678",
  "name": "Organization Name",
  "type": "organization"
}
```

## Domain types

### API Key Requester Unconfirmed Error Details

- `type APIKeyRequesterUnconfirmedErrorDetails`

  - `ErrorCode APIKeyRequesterUnconfirmedErrorCode`

### Change Outcome Unknown Error Details

- `type ChangeOutcomeUnknownErrorDetails`

  - `ErrorCode ChangeOutcomeUnknownErrorCode`

### Concurrent Membership Change Error Details

- `type ConcurrentMembershipChangeErrorDetails`

  - `ErrorCode ConcurrentMembershipChangeErrorCode`

### Org Member Limit Exceeded Error Details

- `type OrgMemberLimitExceededErrorDetails`

  - `ErrorCode OrgMemberLimitExceededErrorCode`

### Organization Info

- `type OrganizationInfo`

  - `Type Organization`

    Object type.

    For Organizations, this is always `"organization"`.

    default: organization

  - `ID string`

    ID of the Organization.

    format: uuid

  - `Name string`

    Name of the Organization.

### Organization Role

- `type OrganizationRole string`

  - `const OrganizationRoleAdmin OrganizationRole = "admin"`

  - `const OrganizationRoleBilling OrganizationRole = "billing"`

  - `const OrganizationRoleClaudeCodeUser OrganizationRole = "claude_code_user"`

  - `const OrganizationRoleDeveloper OrganizationRole = "developer"`

  - `const OrganizationRoleManaged OrganizationRole = "managed"`

  - `const OrganizationRoleMembershipAdmin OrganizationRole = "membership_admin"`

  - `const OrganizationRoleOwner OrganizationRole = "owner"`

  - `const OrganizationRolePrimaryOwner OrganizationRole = "primary_owner"`

  - `const OrganizationRoleUser OrganizationRole = "user"`

### RBAC Role Not Found Error Details

- `type RBACRoleNotFoundErrorDetails`

  - `ErrorCode RBACRoleNotFoundErrorCode`

## Errors

### ErrorCodeOrgMemberLimitExceeded

HTTP status 400, error code `org_member_limit_exceeded`

- `const ErrorCodeOrgMemberLimitExceeded ErrorCode = "org_member_limit_exceeded"`

  The organization has reached the member limit that Anthropic set for it. Pending invites count toward the limit.

### ErrorCodeAPIKeyRequesterUnconfirmed

HTTP status 403, error code `api_key_requester_unconfirmed`

- `const ErrorCodeAPIKeyRequesterUnconfirmed ErrorCode = "api_key_requester_unconfirmed"`

  The API could not confirm that this request came from your organization, so it refused a change to an API key. If you were updating an API key, the key did not change. If you were archiving a service account, it is archived, but some of its API keys are not. If you were removing a user, they are still a member, but they may be signed out and some of their API keys may be turned off. It is safe to send the same request again. If the error continues, contact Anthropic support and give them the `request_id` from this response.

### ErrorCodeRBACRoleNotFound

HTTP status 404, error code `rbac_role_not_found`

- `const ErrorCodeRBACRoleNotFound ErrorCode = "rbac_role_not_found"`

  No RBAC Role with this ID was found.

### ErrorCodeConcurrentMembershipChange

HTTP status 409, error code `concurrent_membership_change`

- `const ErrorCodeConcurrentMembershipChange ErrorCode = "concurrent_membership_change"`

  Another change to the organization's members is in progress. Retry the request once it completes.

### ErrorCodeChangeOutcomeUnknown

HTTP status 503, error code `change_outcome_unknown`

- `const ErrorCodeChangeOutcomeUnknown ErrorCode = "change_outcome_unknown"`

  Some of the request's changes may have been saved and others not. Send the same request again to finish it; changes already saved aren't repeated.

## Organization › API Keys

### List API Keys

`client.Organization.APIKeys.List(ctx, query) (*Page[APIKey], error)`

**GET** `/v1/organizations/api_keys`

List API Keys

#### Parameters

- `query OrganizationAPIKeyListParams`

  - `AfterID param.Opt[string] Optional` (query parameter)

    ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately after this object.

  - `BeforeID param.Opt[string] Optional` (query parameter)

    ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately before this object.

  - `CreatedByUserID param.Opt[string] Optional` (query parameter)

    Filter by the ID of the User who created the object.

  - `KeyTypes []APIKeyType Optional` (query parameter)

    Filter by type of API key. Admin API keys are listed only if you ask for them.

    - `const APIKeyTypeLegacyAdmin APIKeyType = "legacy_admin"`

    - `const APIKeyTypeLegacyWorkspace APIKeyType = "legacy_workspace"`

    - `const APIKeyTypeServiceAccount APIKeyType = "service_account"`

    - `const APIKeyTypeUser APIKeyType = "user"`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of items to return per page.

    Defaults to `20`. Ranges from `1` to `1000`.

    minimum: 1, maximum: 1000

  - `PrincipalIDs []string Optional` (query parameter)

    Filter by the ID of the user or service account that the API key acts as.
    An empty value matches the API keys that act as neither.

  - `Status OrganizationAPIKeyListParamsStatus Optional` (query parameter)

    Filter by API key status.

    - `const OrganizationAPIKeyListParamsStatusActive OrganizationAPIKeyListParamsStatus = "active"`

    - `const OrganizationAPIKeyListParamsStatusArchived OrganizationAPIKeyListParamsStatus = "archived"`

    - `const OrganizationAPIKeyListParamsStatusExpired OrganizationAPIKeyListParamsStatus = "expired"`

    - `const OrganizationAPIKeyListParamsStatusInactive OrganizationAPIKeyListParamsStatus = "inactive"`

  - `WorkspaceID param.Opt[string] Optional` (query parameter)

    Filter by Workspace ID.

#### Returns

- `type APIKey`

  - `Type APIKey`

    Object type.

    For API Keys, this is always `"api_key"`.

    default: api_key

  - `ID string`

    ID of the API key.

  - `CreatedAt Time`

    RFC 3339 datetime string indicating when the API Key was created.

    format: date-time

  - `CreatedBy APIKeyCreatedBy`

    The ID and type of the actor that created the API key, or `null` when the
    creator is not recorded (legacy, workload-identity-federated, or
    system-created keys).

    - `Type APIKeyCreatedByType`

      Type of the actor that created the object.

      - `const APIKeyCreatedByTypeServiceAccount APIKeyCreatedByType = "service_account"`

      - `const APIKeyCreatedByTypeUser APIKeyCreatedByType = "user"`

    - `ID string`

      ID of the actor that created the object.

  - `ExpiresAt Time`

    RFC 3339 datetime string indicating when the API Key expires, or `null` if it never expires.

    format: date-time

  - `KeyType APIKeyType`

    Type of the API key.

    - `"user"` or `"service_account"`: acts as the user or service account in `principal`.
    - `"legacy_workspace"`: has a Workspace and no `principal`.
    - `"legacy_admin"`: an Admin API key, which has no Workspace and no `principal`.

    No type will ever need more data, because `principal` and `scope` hold it.

    - `const APIKeyTypeLegacyAdmin APIKeyType = "legacy_admin"`

    - `const APIKeyTypeLegacyWorkspace APIKeyType = "legacy_workspace"`

    - `const APIKeyTypeServiceAccount APIKeyType = "service_account"`

    - `const APIKeyTypeUser APIKeyType = "user"`

  - `Name string`

    Name of the API key.

  - `PartialKeyHint string`

    Partially redacted hint for the API key.

  - `Principal APIKeyPrincipalUnion`

    The principal the API key acts as (a User or a Service Account), or `null` if the API key is not bound to a principal.

    - `type APIKeyUserActor`

      - `Type UserActor`

        Principal type. Always `"user_actor"` for a User.

        default: user_actor

      - `UserID string`

        ID of the User the API key acts as.

    - `type APIKeyServiceAccountActor`

      - `Type ServiceAccountActor`

        Principal type. Always `"service_account_actor"` for a Service Account.

        default: service_account_actor

      - `ServiceAccountID string`

        ID of the Service Account the API key acts as.

  - `Scope APIKeyScopeUnion`

    Where the API key belongs: its Workspace (`{"type": "workspace", "workspace_id": "wrkspc_..."}`, with the Workspace's real ID even when it is the organization's default Workspace), or the organization (`{"type": "organization"}`) for an Admin API key or a principal-bound API key that has no Workspace.

    - `type APIKeyOrganizationScope`

      - `Type Organization`

        Scope type. Always `"organization"`: the API key has no Workspace. Only a principal-bound API key or an Admin API key can have this scope.

        default: organization

    - `type APIKeyWorkspaceScope`

      - `Type Workspace`

        Scope type. Always `"workspace"`: the API key belongs to one Workspace.

        default: workspace

      - `WorkspaceID string`

        ID of the Workspace the API key belongs to, including when it is the organization's default Workspace.

  - `Status APIKeyStatus`

    Status of the API key.

    - `const APIKeyStatusActive APIKeyStatus = "active"`

    - `const APIKeyStatusArchived APIKeyStatus = "archived"`

    - `const APIKeyStatusExpired APIKeyStatus = "expired"`

    - `const APIKeyStatusInactive APIKeyStatus = "inactive"`

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.APIKeys.List(context.TODO(), anthropic.OrganizationAPIKeyListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

### Retrieve API Key (Admin API)

`client.Organization.APIKeys.Get(ctx, apiKeyID) (*APIKey, error)`

**GET** `/v1/organizations/api_keys/{api_key_id}`

Retrieve information about a single API key in your organization, looked up by its ID. This Admin API endpoint requires an Admin API key, is intended for programmatic key management, and never returns the key's secret value. To view or create your own API keys, go to [API keys](https://platform.claude.com/keys/api-keys) in the Claude Console.

#### Parameters

- `apiKeyID string` (path parameter)

  ID of the API key.

#### Returns

- `type APIKey`

  - `Type APIKey`

    Object type.

    For API Keys, this is always `"api_key"`.

    default: api_key

  - `ID string`

    ID of the API key.

  - `CreatedAt Time`

    RFC 3339 datetime string indicating when the API Key was created.

    format: date-time

  - `CreatedBy APIKeyCreatedBy`

    The ID and type of the actor that created the API key, or `null` when the
    creator is not recorded (legacy, workload-identity-federated, or
    system-created keys).

    - `Type APIKeyCreatedByType`

      Type of the actor that created the object.

      - `const APIKeyCreatedByTypeServiceAccount APIKeyCreatedByType = "service_account"`

      - `const APIKeyCreatedByTypeUser APIKeyCreatedByType = "user"`

    - `ID string`

      ID of the actor that created the object.

  - `ExpiresAt Time`

    RFC 3339 datetime string indicating when the API Key expires, or `null` if it never expires.

    format: date-time

  - `KeyType APIKeyType`

    Type of the API key.

    - `"user"` or `"service_account"`: acts as the user or service account in `principal`.
    - `"legacy_workspace"`: has a Workspace and no `principal`.
    - `"legacy_admin"`: an Admin API key, which has no Workspace and no `principal`.

    No type will ever need more data, because `principal` and `scope` hold it.

    - `const APIKeyTypeLegacyAdmin APIKeyType = "legacy_admin"`

    - `const APIKeyTypeLegacyWorkspace APIKeyType = "legacy_workspace"`

    - `const APIKeyTypeServiceAccount APIKeyType = "service_account"`

    - `const APIKeyTypeUser APIKeyType = "user"`

  - `Name string`

    Name of the API key.

  - `PartialKeyHint string`

    Partially redacted hint for the API key.

  - `Principal APIKeyPrincipalUnion`

    The principal the API key acts as (a User or a Service Account), or `null` if the API key is not bound to a principal.

    - `type APIKeyUserActor`

      - `Type UserActor`

        Principal type. Always `"user_actor"` for a User.

        default: user_actor

      - `UserID string`

        ID of the User the API key acts as.

    - `type APIKeyServiceAccountActor`

      - `Type ServiceAccountActor`

        Principal type. Always `"service_account_actor"` for a Service Account.

        default: service_account_actor

      - `ServiceAccountID string`

        ID of the Service Account the API key acts as.

  - `Scope APIKeyScopeUnion`

    Where the API key belongs: its Workspace (`{"type": "workspace", "workspace_id": "wrkspc_..."}`, with the Workspace's real ID even when it is the organization's default Workspace), or the organization (`{"type": "organization"}`) for an Admin API key or a principal-bound API key that has no Workspace.

    - `type APIKeyOrganizationScope`

      - `Type Organization`

        Scope type. Always `"organization"`: the API key has no Workspace. Only a principal-bound API key or an Admin API key can have this scope.

        default: organization

    - `type APIKeyWorkspaceScope`

      - `Type Workspace`

        Scope type. Always `"workspace"`: the API key belongs to one Workspace.

        default: workspace

      - `WorkspaceID string`

        ID of the Workspace the API key belongs to, including when it is the organization's default Workspace.

  - `Status APIKeyStatus`

    Status of the API key.

    - `const APIKeyStatusActive APIKeyStatus = "active"`

    - `const APIKeyStatusArchived APIKeyStatus = "archived"`

    - `const APIKeyStatusExpired APIKeyStatus = "expired"`

    - `const APIKeyStatusInactive APIKeyStatus = "inactive"`

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	apiKey, err := client.Organization.APIKeys.Get(context.TODO(), "api_key_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", apiKey.ID)
}
```

##### Response (200)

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

### Update API Key

`client.Organization.APIKeys.Update(ctx, apiKeyID, body) (*APIKey, error)`

**POST** `/v1/organizations/api_keys/{api_key_id}`

Update API Key

#### Parameters

- `apiKeyID string` (path parameter)

  ID of the API key.

- `body OrganizationAPIKeyUpdateParams`

  - `Name param.Opt[string] Optional`

    Name of the API key.

    minLength: 1, maxLength: 500

  - `Status OrganizationAPIKeyUpdateParamsStatus Optional`

    Status of the API key.

    - `const OrganizationAPIKeyUpdateParamsStatusActive OrganizationAPIKeyUpdateParamsStatus = "active"`

    - `const OrganizationAPIKeyUpdateParamsStatusArchived OrganizationAPIKeyUpdateParamsStatus = "archived"`

    - `const OrganizationAPIKeyUpdateParamsStatusInactive OrganizationAPIKeyUpdateParamsStatus = "inactive"`

#### Returns

- `type APIKey`

  - `Type APIKey`

    Object type.

    For API Keys, this is always `"api_key"`.

    default: api_key

  - `ID string`

    ID of the API key.

  - `CreatedAt Time`

    RFC 3339 datetime string indicating when the API Key was created.

    format: date-time

  - `CreatedBy APIKeyCreatedBy`

    The ID and type of the actor that created the API key, or `null` when the
    creator is not recorded (legacy, workload-identity-federated, or
    system-created keys).

    - `Type APIKeyCreatedByType`

      Type of the actor that created the object.

      - `const APIKeyCreatedByTypeServiceAccount APIKeyCreatedByType = "service_account"`

      - `const APIKeyCreatedByTypeUser APIKeyCreatedByType = "user"`

    - `ID string`

      ID of the actor that created the object.

  - `ExpiresAt Time`

    RFC 3339 datetime string indicating when the API Key expires, or `null` if it never expires.

    format: date-time

  - `KeyType APIKeyType`

    Type of the API key.

    - `"user"` or `"service_account"`: acts as the user or service account in `principal`.
    - `"legacy_workspace"`: has a Workspace and no `principal`.
    - `"legacy_admin"`: an Admin API key, which has no Workspace and no `principal`.

    No type will ever need more data, because `principal` and `scope` hold it.

    - `const APIKeyTypeLegacyAdmin APIKeyType = "legacy_admin"`

    - `const APIKeyTypeLegacyWorkspace APIKeyType = "legacy_workspace"`

    - `const APIKeyTypeServiceAccount APIKeyType = "service_account"`

    - `const APIKeyTypeUser APIKeyType = "user"`

  - `Name string`

    Name of the API key.

  - `PartialKeyHint string`

    Partially redacted hint for the API key.

  - `Principal APIKeyPrincipalUnion`

    The principal the API key acts as (a User or a Service Account), or `null` if the API key is not bound to a principal.

    - `type APIKeyUserActor`

      - `Type UserActor`

        Principal type. Always `"user_actor"` for a User.

        default: user_actor

      - `UserID string`

        ID of the User the API key acts as.

    - `type APIKeyServiceAccountActor`

      - `Type ServiceAccountActor`

        Principal type. Always `"service_account_actor"` for a Service Account.

        default: service_account_actor

      - `ServiceAccountID string`

        ID of the Service Account the API key acts as.

  - `Scope APIKeyScopeUnion`

    Where the API key belongs: its Workspace (`{"type": "workspace", "workspace_id": "wrkspc_..."}`, with the Workspace's real ID even when it is the organization's default Workspace), or the organization (`{"type": "organization"}`) for an Admin API key or a principal-bound API key that has no Workspace.

    - `type APIKeyOrganizationScope`

      - `Type Organization`

        Scope type. Always `"organization"`: the API key has no Workspace. Only a principal-bound API key or an Admin API key can have this scope.

        default: organization

    - `type APIKeyWorkspaceScope`

      - `Type Workspace`

        Scope type. Always `"workspace"`: the API key belongs to one Workspace.

        default: workspace

      - `WorkspaceID string`

        ID of the Workspace the API key belongs to, including when it is the organization's default Workspace.

  - `Status APIKeyStatus`

    Status of the API key.

    - `const APIKeyStatusActive APIKeyStatus = "active"`

    - `const APIKeyStatusArchived APIKeyStatus = "archived"`

    - `const APIKeyStatusExpired APIKeyStatus = "expired"`

    - `const APIKeyStatusInactive APIKeyStatus = "inactive"`

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeOrgAPIKeyLimitExceeded` (HTTP status 400, error code `org_api_key_limit_exceeded`)

  The organization has reached its limit of active API keys.

- `ErrorCodeWorkspaceAPIKeyLimitExceeded` (HTTP status 400, error code `workspace_api_key_limit_exceeded`)

  The workspace has reached its limit of active API keys.

- `ErrorCodeAPIKeyRequesterUnconfirmed` (HTTP status 403, error code `api_key_requester_unconfirmed`)

  The API could not confirm that this request came from your organization, so it refused a change to an API key. If you were updating an API key, the key did not change. If you were archiving a service account, it is archived, but some of its API keys are not. If you were removing a user, they are still a member, but they may be signed out and some of their API keys may be turned off. It is safe to send the same request again. If the error continues, contact Anthropic support and give them the `request_id` from this response.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	apiKey, err := client.Organization.APIKeys.Update(
		context.TODO(),
		"api_key_id",
		anthropic.OrganizationAPIKeyUpdateParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", apiKey.ID)
}
```

##### Response (200)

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

## Organization › External Keys

### Create External Key

`client.Organization.ExternalKeys.New(ctx, body) (*ExternalKey, error)`

**POST** `/v1/organizations/external_keys`

Create an external key config owned by the caller's organization.

#### Parameters

- `body OrganizationExternalKeyNewParams`

  - `ProviderConfig OrganizationExternalKeyNewParamsProviderConfigUnion`

    KMS provider identity and auth coordinates.

    - `type AWSExternalKeyConfig`

      - `Type AWS`

      - `KMSARN string`

        Full ARN of the AWS KMS key. On Claude Platform on AWS, alias ARNs are rejected, and your organization's own key must be a single-Region key.

        maxLength: 2048

      - `Region string Optional`

        AWS region. Derived from `kms_arn` if omitted.

    - `type GCPExternalKeyConfig`

      - `Type GCP`

      - `KeyName string`

        Full resource name of the Cloud KMS key.

    - `type AzureExternalKeyConfigParam`

      Azure Key Vault provider configuration.

      - `Type Azure`

      - `KeyName string`

        Name of the key within the vault.

      - `TenantID string`

        Azure AD tenant ID.

      - `VaultURI string`

        Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

      - `ClientID string Optional`

        Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.

  - `DisplayName param.Opt[string] Optional`

    Human-friendly display name.

    minLength: 1, maxLength: 255

  - `Geo OrganizationExternalKeyNewParamsGeo Optional`

    Data residency geo. Only `us` is supported.

    - `const OrganizationExternalKeyNewParamsGeoUs OrganizationExternalKeyNewParamsGeo = "us"`

  - `UserProfileID param.Opt[string] Optional`

    ID of a user profile to bind the key to. A user profile represents one of your customers: bind a customer's key to that customer's user profile. A key bound to a user profile can only be attached to a Workspace that has the same user profile, and the binding cannot be changed later. Omit this field only for your organization's own key, never a customer's. A key created without a user profile ID can't be attached to a Workspace that has a user profile, and you can't add one to the key later.

#### Returns

- `type ExternalKey`

  CMEK external key config belonging to the caller's organization.

  Configs are organization-scoped. Workspaces attach to a config; once any
  workspace references it, the provider fields become effectively immutable
  (existing encrypted data needs the config for decrypt).

  - `Type ExternalKey`

    default: external_key

  - `ID string`

    Identifier of the external key config: a tagged ID prefixed `ekey_`, or, on Claude Platform on AWS, an AWS KMS key's ARN.

  - `Attachment ExternalKeyAttachmentUnion`

    Whether any workspace uses this config to encrypt its data — counting live and archived workspaces (an archived workspace's data remains encrypted under the config), excluding deleted ones. Only an attached config is used by the encryption path; an `unattached` config is inert and can be deleted.

    - `type ExternalKeyAttachedAttachment`

      - `Type Attached`

        default: attached

    - `type ExternalKeyUnattachedAttachment`

      - `Type Unattached`

        default: unattached

  - `CreatedAt Time`

    format: date-time

  - `DisplayName string`

    Human-friendly display name. Null if none was set.

  - `Geo string`

    Data residency geo. Selects the region this key is used in.

  - `ProviderConfig ExternalKeyProviderConfigUnion`

    KMS provider identity and auth coordinates.

    - `type AWSExternalKeyConfig`

      - `Type AWS`

      - `KMSARN string`

        Full ARN of the AWS KMS key. On Claude Platform on AWS, alias ARNs are rejected, and your organization's own key must be a single-Region key.

        maxLength: 2048

      - `Region string Optional`

        AWS region. Derived from `kms_arn` if omitted.

    - `type GCPExternalKeyConfig`

      - `Type GCP`

      - `KeyName string`

        Full resource name of the Cloud KMS key.

    - `type AzureExternalKeyConfig`

      - `Type Azure`

      - `KeyName string`

        Name of the key within the vault.

      - `TenantID string`

        Azure AD tenant ID.

      - `VaultURI string`

        Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

      - `ClientID string Optional`

        Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.

  - `UpdatedAt Time`

    format: date-time

  - `UserProfileID string`

    ID of the user profile the key is bound to, or null if the key is not bound to one. A key bound to a user profile can only be attached to a Workspace that has the same user profile. A key that isn't bound can only be attached to a Workspace that has no user profile.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeUserProfileNotFound` (HTTP status 400, error code `user_profile_not_found`)

  The request depends on a user profile that does not exist in the organization or is no longer active. The request either names this user profile by ID, or names a resource, such as an External Key, that is bound to it.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	externalKey, err := client.Organization.ExternalKeys.New(context.TODO(), anthropic.OrganizationExternalKeyNewParams{
		ProviderConfig: anthropic.OrganizationExternalKeyNewParamsProviderConfigUnion{
			OfAWS: &anthropic.AWSExternalKeyConfigParam{
				KMSARN: "arn:aws:kms:us-east-1:111122223333:key/abcd1234-5678-90ab-cdef-000011112222",
			},
		},
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", externalKey.ID)
}
```

##### Response (200)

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

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	externalKey, err := client.Organization.ExternalKeys.New(context.TODO(), anthropic.OrganizationExternalKeyNewParams{
		ProviderConfig: anthropic.OrganizationExternalKeyNewParamsProviderConfigUnion{
			OfAWS: &anthropic.AWSExternalKeyConfigParam{
				KMSARN: "arn:aws:kms:us-east-1:111122223333:key/abcd1234-5678-90ab-cdef-000011112222",
			},
		},
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", externalKey.ID)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	externalKey, err := client.Organization.ExternalKeys.New(context.TODO(), anthropic.OrganizationExternalKeyNewParams{
		ProviderConfig: anthropic.OrganizationExternalKeyNewParamsProviderConfigUnion{
			OfAWS: &anthropic.AWSExternalKeyConfigParam{
				KMSARN: "arn:aws:kms:us-east-1:111122223333:key/abcd1234-5678-90ab-cdef-000011112222",
			},
		},
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", externalKey.ID)
}
```

### List External Keys

`client.Organization.ExternalKeys.List(ctx, query) (*PageCursor[ExternalKey], error)`

**GET** `/v1/organizations/external_keys`

List external key configs in the caller's organization.

Results are ordered by creation time (newest first). Use the
`next_page` cursor from the response to fetch subsequent pages.

#### Parameters

- `query OrganizationExternalKeyListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of results per page.

    minimum: 1, maximum: 100

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page`.

#### Returns

- `type ExternalKey`

  CMEK external key config belonging to the caller's organization.

  Configs are organization-scoped. Workspaces attach to a config; once any
  workspace references it, the provider fields become effectively immutable
  (existing encrypted data needs the config for decrypt).

  - `Type ExternalKey`

    default: external_key

  - `ID string`

    Identifier of the external key config: a tagged ID prefixed `ekey_`, or, on Claude Platform on AWS, an AWS KMS key's ARN.

  - `Attachment ExternalKeyAttachmentUnion`

    Whether any workspace uses this config to encrypt its data — counting live and archived workspaces (an archived workspace's data remains encrypted under the config), excluding deleted ones. Only an attached config is used by the encryption path; an `unattached` config is inert and can be deleted.

    - `type ExternalKeyAttachedAttachment`

      - `Type Attached`

        default: attached

    - `type ExternalKeyUnattachedAttachment`

      - `Type Unattached`

        default: unattached

  - `CreatedAt Time`

    format: date-time

  - `DisplayName string`

    Human-friendly display name. Null if none was set.

  - `Geo string`

    Data residency geo. Selects the region this key is used in.

  - `ProviderConfig ExternalKeyProviderConfigUnion`

    KMS provider identity and auth coordinates.

    - `type AWSExternalKeyConfig`

      - `Type AWS`

      - `KMSARN string`

        Full ARN of the AWS KMS key. On Claude Platform on AWS, alias ARNs are rejected, and your organization's own key must be a single-Region key.

        maxLength: 2048

      - `Region string Optional`

        AWS region. Derived from `kms_arn` if omitted.

    - `type GCPExternalKeyConfig`

      - `Type GCP`

      - `KeyName string`

        Full resource name of the Cloud KMS key.

    - `type AzureExternalKeyConfig`

      - `Type Azure`

      - `KeyName string`

        Name of the key within the vault.

      - `TenantID string`

        Azure AD tenant ID.

      - `VaultURI string`

        Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

      - `ClientID string Optional`

        Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.

  - `UpdatedAt Time`

    format: date-time

  - `UserProfileID string`

    ID of the user profile the key is bound to, or null if the key is not bound to one. A key bound to a user profile can only be attached to a Workspace that has the same user profile. A key that isn't bound can only be attached to a Workspace that has no user profile.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.ExternalKeys.List(context.TODO(), anthropic.OrganizationExternalKeyListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	page, err := client.Organization.ExternalKeys.List(context.TODO(), anthropic.OrganizationExternalKeyListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	page, err := client.Organization.ExternalKeys.List(context.TODO(), anthropic.OrganizationExternalKeyListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

### Get External Key

`client.Organization.ExternalKeys.Get(ctx, externalKeyID) (*ExternalKey, error)`

**GET** `/v1/organizations/external_keys/{external_key_id}`

Retrieve a single external key config in the caller's organization by ID.

#### Parameters

- `externalKeyID string` (path parameter)

  ID of the External Key.

  maxLength: 2048

#### Returns

- `type ExternalKey`

  CMEK external key config belonging to the caller's organization.

  Configs are organization-scoped. Workspaces attach to a config; once any
  workspace references it, the provider fields become effectively immutable
  (existing encrypted data needs the config for decrypt).

  - `Type ExternalKey`

    default: external_key

  - `ID string`

    Identifier of the external key config: a tagged ID prefixed `ekey_`, or, on Claude Platform on AWS, an AWS KMS key's ARN.

  - `Attachment ExternalKeyAttachmentUnion`

    Whether any workspace uses this config to encrypt its data — counting live and archived workspaces (an archived workspace's data remains encrypted under the config), excluding deleted ones. Only an attached config is used by the encryption path; an `unattached` config is inert and can be deleted.

    - `type ExternalKeyAttachedAttachment`

      - `Type Attached`

        default: attached

    - `type ExternalKeyUnattachedAttachment`

      - `Type Unattached`

        default: unattached

  - `CreatedAt Time`

    format: date-time

  - `DisplayName string`

    Human-friendly display name. Null if none was set.

  - `Geo string`

    Data residency geo. Selects the region this key is used in.

  - `ProviderConfig ExternalKeyProviderConfigUnion`

    KMS provider identity and auth coordinates.

    - `type AWSExternalKeyConfig`

      - `Type AWS`

      - `KMSARN string`

        Full ARN of the AWS KMS key. On Claude Platform on AWS, alias ARNs are rejected, and your organization's own key must be a single-Region key.

        maxLength: 2048

      - `Region string Optional`

        AWS region. Derived from `kms_arn` if omitted.

    - `type GCPExternalKeyConfig`

      - `Type GCP`

      - `KeyName string`

        Full resource name of the Cloud KMS key.

    - `type AzureExternalKeyConfig`

      - `Type Azure`

      - `KeyName string`

        Name of the key within the vault.

      - `TenantID string`

        Azure AD tenant ID.

      - `VaultURI string`

        Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

      - `ClientID string Optional`

        Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.

  - `UpdatedAt Time`

    format: date-time

  - `UserProfileID string`

    ID of the user profile the key is bound to, or null if the key is not bound to one. A key bound to a user profile can only be attached to a Workspace that has the same user profile. A key that isn't bound can only be attached to a Workspace that has no user profile.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	externalKey, err := client.Organization.ExternalKeys.Get(context.TODO(), "external_key_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", externalKey.ID)
}
```

##### Response (200)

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

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	externalKey, err := client.Organization.ExternalKeys.Get(context.TODO(), "external_key_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", externalKey.ID)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	externalKey, err := client.Organization.ExternalKeys.Get(context.TODO(), "external_key_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", externalKey.ID)
}
```

### Update External Key

`client.Organization.ExternalKeys.Update(ctx, externalKeyID, body) (*ExternalKey, error)`

**POST** `/v1/organizations/external_keys/{external_key_id}`

Partially update an external key config. Omitted fields are left unchanged.

`display_name` is always editable. `geo` and `provider_config` cannot
be changed once any workspace references this config, and a Google Cloud
key's provider and `key_name` cannot be changed at all.

#### Parameters

- `externalKeyID string` (path parameter)

  ID of the External Key.

  maxLength: 2048

- `body OrganizationExternalKeyUpdateParams`

  - `DisplayName param.Opt[string] Optional`

    Human-friendly display name.

    minLength: 1, maxLength: 255

  - `Geo OrganizationExternalKeyUpdateParamsGeo Optional`

    Data residency geo. Only `us` is supported.

    - `const OrganizationExternalKeyUpdateParamsGeoUs OrganizationExternalKeyUpdateParamsGeo = "us"`

  - `ProviderConfig OrganizationExternalKeyUpdateParamsProviderConfigUnion Optional`

    KMS provider identity and auth coordinates.

    - `type AWSExternalKeyConfig`

      - `Type AWS`

      - `KMSARN string`

        Full ARN of the AWS KMS key. On Claude Platform on AWS, alias ARNs are rejected, and your organization's own key must be a single-Region key.

        maxLength: 2048

      - `Region string Optional`

        AWS region. Derived from `kms_arn` if omitted.

    - `type GCPExternalKeyConfig`

      - `Type GCP`

      - `KeyName string`

        Full resource name of the Cloud KMS key.

    - `type AzureExternalKeyConfigParam`

      Azure Key Vault provider configuration.

      - `Type Azure`

      - `KeyName string`

        Name of the key within the vault.

      - `TenantID string`

        Azure AD tenant ID.

      - `VaultURI string`

        Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

      - `ClientID string Optional`

        Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.

#### Returns

- `type ExternalKey`

  CMEK external key config belonging to the caller's organization.

  Configs are organization-scoped. Workspaces attach to a config; once any
  workspace references it, the provider fields become effectively immutable
  (existing encrypted data needs the config for decrypt).

  - `Type ExternalKey`

    default: external_key

  - `ID string`

    Identifier of the external key config: a tagged ID prefixed `ekey_`, or, on Claude Platform on AWS, an AWS KMS key's ARN.

  - `Attachment ExternalKeyAttachmentUnion`

    Whether any workspace uses this config to encrypt its data — counting live and archived workspaces (an archived workspace's data remains encrypted under the config), excluding deleted ones. Only an attached config is used by the encryption path; an `unattached` config is inert and can be deleted.

    - `type ExternalKeyAttachedAttachment`

      - `Type Attached`

        default: attached

    - `type ExternalKeyUnattachedAttachment`

      - `Type Unattached`

        default: unattached

  - `CreatedAt Time`

    format: date-time

  - `DisplayName string`

    Human-friendly display name. Null if none was set.

  - `Geo string`

    Data residency geo. Selects the region this key is used in.

  - `ProviderConfig ExternalKeyProviderConfigUnion`

    KMS provider identity and auth coordinates.

    - `type AWSExternalKeyConfig`

      - `Type AWS`

      - `KMSARN string`

        Full ARN of the AWS KMS key. On Claude Platform on AWS, alias ARNs are rejected, and your organization's own key must be a single-Region key.

        maxLength: 2048

      - `Region string Optional`

        AWS region. Derived from `kms_arn` if omitted.

    - `type GCPExternalKeyConfig`

      - `Type GCP`

      - `KeyName string`

        Full resource name of the Cloud KMS key.

    - `type AzureExternalKeyConfig`

      - `Type Azure`

      - `KeyName string`

        Name of the key within the vault.

      - `TenantID string`

        Azure AD tenant ID.

      - `VaultURI string`

        Key Vault data-plane URI — `https://{vault-name}.vault.azure.net` or `https://{hsm-name}.managedhsm.azure.net`.

      - `ClientID string Optional`

        Azure AD application (client) ID. Omit to use Anthropic's multitenant app. Provide only if using a single-tenant app registration in the customer's directory.

  - `UpdatedAt Time`

    format: date-time

  - `UserProfileID string`

    ID of the user profile the key is bound to, or null if the key is not bound to one. A key bound to a user profile can only be attached to a Workspace that has the same user profile. A key that isn't bound can only be attached to a Workspace that has no user profile.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeExternalKeyInWorkspacePolicy` (HTTP status 400, error code `external_key_in_workspace_policy`)

  The External Key can't be deleted or reconfigured while the organization's Workspace Policy lists it as an allowed key.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	externalKey, err := client.Organization.ExternalKeys.Update(
		context.TODO(),
		"external_key_id",
		anthropic.OrganizationExternalKeyUpdateParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", externalKey.ID)
}
```

##### Response (200)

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

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	externalKey, err := client.Organization.ExternalKeys.Update(
		context.TODO(),
		"external_key_id",
		anthropic.OrganizationExternalKeyUpdateParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", externalKey.ID)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	externalKey, err := client.Organization.ExternalKeys.Update(
		context.TODO(),
		"external_key_id",
		anthropic.OrganizationExternalKeyUpdateParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", externalKey.ID)
}
```

### Delete External Key

`client.Organization.ExternalKeys.Delete(ctx, externalKeyID) (*OrganizationExternalKeyDeleteResponse, error)`

**DELETE** `/v1/organizations/external_keys/{external_key_id}`

Delete an external key config.

The request is rejected if any workspace still references this config.

#### Parameters

- `externalKeyID string` (path parameter)

  ID of the External Key.

  maxLength: 2048

#### Returns

- `type OrganizationExternalKeyDeleteResponse`

  - `Type ExternalKeyDeleted`

    default: external_key_deleted

  - `ExternalKeyID string`

    ID of the deleted External Key.

  - `ID string`

    **Deprecated**: Use `external_key_id` instead; `id` always has the same value.

    ID of the deleted External Key.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeExternalKeyInWorkspacePolicy` (HTTP status 400, error code `external_key_in_workspace_policy`)

  The External Key can't be deleted or reconfigured while the organization's Workspace Policy lists it as an allowed key.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	externalKey, err := client.Organization.ExternalKeys.Delete(context.TODO(), "external_key_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", externalKey.ID)
}
```

##### Response (200)

```json
{
  "id": "ekey_01AbCdEfGhIjKlMnOpQrStUv",
  "external_key_id": "ekey_01AbCdEfGhIjKlMnOpQrStUv",
  "type": "external_key_deleted"
}
```

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	externalKey, err := client.Organization.ExternalKeys.Delete(context.TODO(), "external_key_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", externalKey.ID)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	externalKey, err := client.Organization.ExternalKeys.Delete(context.TODO(), "external_key_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", externalKey.ID)
}
```

### Validate External Key

`client.Organization.ExternalKeys.Validate(ctx, externalKeyID) (*OrganizationExternalKeyValidateResponse, error)`

**POST** `/v1/organizations/external_keys/{external_key_id}/validate`

Validate an external key config against the customer's KMS.

Anthropic performs an encrypt/decrypt roundtrip against the configured
KMS key and waits up to 30 seconds for the result. The response status is
`success` if the roundtrip succeeded, or `failure` with an error
message if it failed or timed out.

#### Parameters

- `externalKeyID string` (path parameter)

  ID of the External Key.

  maxLength: 2048

#### Returns

- `type OrganizationExternalKeyValidateResponse`

  Result of a validation roundtrip against the customer's KMS.

  HTTP 200 for both outcomes — the operation completed; `status` says
  whether the key works.

  - `Type ExternalKeyValidation`

    default: external_key_validation

  - `Error string`

    Error message when status is `failure`. Null otherwise.

  - `Status OrganizationExternalKeyValidateResponseStatus`

    `success` — encrypt/decrypt roundtrip succeeded. `failure` — the roundtrip failed or timed out; see `error`.

    - `const OrganizationExternalKeyValidateResponseStatusFailure OrganizationExternalKeyValidateResponseStatus = "failure"`

    - `const OrganizationExternalKeyValidateResponseStatusSuccess OrganizationExternalKeyValidateResponseStatus = "success"`

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	response, err := client.Organization.ExternalKeys.Validate(context.TODO(), "external_key_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", response.Error)
}
```

##### Response (200)

```json
{
  "error": "error",
  "status": "failure",
  "type": "external_key_validation"
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	response, err := client.Organization.ExternalKeys.Validate(context.TODO(), "external_key_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", response.Error)
}
```

## Organization › Federation › Issuers

### Create Federation Issuer

`client.Organization.Federation.Issuers.New(ctx, body) (*FederationIssuer, error)`

**POST** `/v1/organizations/federation_issuers`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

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

#### Parameters

- `body OrganizationFederationIssuerNewParams`

  - `IssuerURL string`

    The `iss` claim value to match against.

    minLength: 1

  - `Name string`

    Slug identifier (lowercase, digits, hyphens). Unique within the organization; a duplicate name returns 409.

    minLength: 1, maxLength: 255

  - `CheckJTI param.Opt[bool] Optional`

    Whether the jwt-bearer exchange enforces JTI single-use (replay protection) for tokens from this issuer. Defaults to true. Applies only to assertions carrying a `jti` claim; tokens without one are accepted without single-use enforcement.

  - `JWKS OrganizationFederationIssuerNewParamsJWKSUnion Optional`

    How signing keys are obtained. Defaults to OIDC discovery.

    - `type JWKSDiscovery`

      JWKS via the issuer's OIDC discovery document.

      - `Type Discovery`

      - `CACertPEM string Optional`

        Optional custom CA (PEM) for TLS verification of the JWKS fetch.

        maxLength: 8192

      - `DiscoveryBase string Optional`

        Set when the discovery URL differs from `issuer_url`.

    - `type JWKSExplicitURL`

      JWKS fetched from a fixed endpoint.

      - `Type ExplicitURL`

      - `URL string`

        JWKS endpoint.

        minLength: 1

      - `CACertPEM string Optional`

        Optional custom CA (PEM) for TLS verification of the JWKS fetch.

        maxLength: 8192

    - `type JWKSInline`

      JWKS supplied directly; no network fetch.

      - `Type Inline`

      - `Keys []map[string]any`

        Inline JWK objects.

        minItems: 1

  - `MaxJWTLifetimeSeconds param.Opt[int64] Optional`

    Maximum allowed iat→exp spread for assertions from this issuer (1-176400 seconds, i.e. up to 49h). Defaults to 3600 (1h). Assertions must carry both `iat` and `exp`; a missing `iat` is rejected.

    minimum: 1, maximum: 176400

#### Returns

- `type FederationIssuer`

  Registered external OIDC identity provider.

  Records an external IdP the organization trusts for the RFC 7523
  jwt-bearer grant. The `issuer_url` must match the JWT `iss` claim exactly.

  - `Type FederationIssuer`

    default: federation_issuer

  - `ID string`

    Tagged ID of the federation issuer.

  - `ArchivedAt Time`

    If set, all rules referencing this issuer reject token exchange.

    format: date-time

  - `ArchivedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that archived this issuer.

  - `CheckJTI bool`

    Whether the jwt-bearer exchange enforces JTI single-use (replay protection) for tokens from this issuer. Applies only to assertions carrying a `jti` claim; tokens without one are accepted without single-use enforcement.

  - `CreatedAt Time`

    When this issuer was created.

    format: date-time

  - `CreatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that created this issuer.

  - `IssuerURL string`

    The `iss` claim value. Incoming JWTs must match exactly.

  - `JWKS FederationIssuerJWKSUnion`

    How signing keys are obtained for signature verification.

    - `type JWKSDiscovery`

      JWKS via the issuer's OIDC discovery document.

      - `Type Discovery`

      - `CACertPEM string Optional`

        Optional custom CA (PEM) for TLS verification of the JWKS fetch.

        maxLength: 8192

      - `DiscoveryBase string Optional`

        Set when the discovery URL differs from `issuer_url`.

    - `type JWKSExplicitURL`

      JWKS fetched from a fixed endpoint.

      - `Type ExplicitURL`

      - `URL string`

        JWKS endpoint.

        minLength: 1

      - `CACertPEM string Optional`

        Optional custom CA (PEM) for TLS verification of the JWKS fetch.

        maxLength: 8192

    - `type JWKSInline`

      JWKS supplied directly; no network fetch.

      - `Type Inline`

      - `Keys []map[string]any`

        Inline JWK objects.

        minItems: 1

  - `JWKSPollingDisabledAt Time`

    If set, Anthropic's JWKS poller has paused polling for this issuer after repeated fetch failures. Re-enable by sending `jwks_polling_disabled: false` via the issuer update endpoint (POST) once the upstream JWKS endpoint is fixed. You may need a Console session for this if the issuer backs a rule with any scope other than `workspace:developer` or `workspace:inference`. See [Permissions and constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go#permissions-and-constraints).

    format: date-time

  - `MaxJWTLifetimeSeconds int64`

    Maximum allowed iat→exp spread for assertions from this issuer (1-176400 seconds, i.e. up to 49h). Assertions must carry both `iat` and `exp`; a missing `iat` is rejected.

  - `Name string`

    Admin-chosen slug identifier.

  - `PollStatus FederationIssuerPollStatus`

    Live state of Anthropic's JWKS polling for this issuer. Populated on both single-issuer retrieval and list responses, including archived issuers. Typically null for inline-key issuers (no polling), or when poll status is temporarily unavailable or polling has not started yet.

    - `ConsecutiveFailures int64`

      Consecutive fetch failures since the last success.

    - `LastFetchedAt Time`

      When the last successful fetch completed.

      format: date-time

    - `NextPollAt Time`

      When the next fetch is scheduled. Null if paused.

      format: date-time

  - `UpdatedAt Time`

    When this issuer was last updated.

    format: date-time

  - `UpdatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that last updated this issuer.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	federationIssuer, err := client.Organization.Federation.Issuers.New(context.TODO(), anthropic.OrganizationFederationIssuerNewParams{
		IssuerURL: "https://token.actions.githubusercontent.com",
		Name:      "github-actions",
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", federationIssuer.ID)
}
```

##### Response (200)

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

### List Federation Issuers

`client.Organization.Federation.Issuers.List(ctx, query) (*PageCursor[FederationIssuer], error)`

**GET** `/v1/organizations/federation_issuers`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

List federation issuers in your organization.

Archived issuers are excluded unless `include_archived=true`.

#### Parameters

- `query OrganizationFederationIssuerListParams`

  - `IncludeArchived param.Opt[bool] Optional` (query parameter)

    Include archived resources. Defaults to false.

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of results per page.

    minimum: 1, maximum: 100

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page`.

#### Returns

- `type FederationIssuer`

  Registered external OIDC identity provider.

  Records an external IdP the organization trusts for the RFC 7523
  jwt-bearer grant. The `issuer_url` must match the JWT `iss` claim exactly.

  - `Type FederationIssuer`

    default: federation_issuer

  - `ID string`

    Tagged ID of the federation issuer.

  - `ArchivedAt Time`

    If set, all rules referencing this issuer reject token exchange.

    format: date-time

  - `ArchivedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that archived this issuer.

  - `CheckJTI bool`

    Whether the jwt-bearer exchange enforces JTI single-use (replay protection) for tokens from this issuer. Applies only to assertions carrying a `jti` claim; tokens without one are accepted without single-use enforcement.

  - `CreatedAt Time`

    When this issuer was created.

    format: date-time

  - `CreatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that created this issuer.

  - `IssuerURL string`

    The `iss` claim value. Incoming JWTs must match exactly.

  - `JWKS FederationIssuerJWKSUnion`

    How signing keys are obtained for signature verification.

    - `type JWKSDiscovery`

      JWKS via the issuer's OIDC discovery document.

      - `Type Discovery`

      - `CACertPEM string Optional`

        Optional custom CA (PEM) for TLS verification of the JWKS fetch.

        maxLength: 8192

      - `DiscoveryBase string Optional`

        Set when the discovery URL differs from `issuer_url`.

    - `type JWKSExplicitURL`

      JWKS fetched from a fixed endpoint.

      - `Type ExplicitURL`

      - `URL string`

        JWKS endpoint.

        minLength: 1

      - `CACertPEM string Optional`

        Optional custom CA (PEM) for TLS verification of the JWKS fetch.

        maxLength: 8192

    - `type JWKSInline`

      JWKS supplied directly; no network fetch.

      - `Type Inline`

      - `Keys []map[string]any`

        Inline JWK objects.

        minItems: 1

  - `JWKSPollingDisabledAt Time`

    If set, Anthropic's JWKS poller has paused polling for this issuer after repeated fetch failures. Re-enable by sending `jwks_polling_disabled: false` via the issuer update endpoint (POST) once the upstream JWKS endpoint is fixed. You may need a Console session for this if the issuer backs a rule with any scope other than `workspace:developer` or `workspace:inference`. See [Permissions and constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go#permissions-and-constraints).

    format: date-time

  - `MaxJWTLifetimeSeconds int64`

    Maximum allowed iat→exp spread for assertions from this issuer (1-176400 seconds, i.e. up to 49h). Assertions must carry both `iat` and `exp`; a missing `iat` is rejected.

  - `Name string`

    Admin-chosen slug identifier.

  - `PollStatus FederationIssuerPollStatus`

    Live state of Anthropic's JWKS polling for this issuer. Populated on both single-issuer retrieval and list responses, including archived issuers. Typically null for inline-key issuers (no polling), or when poll status is temporarily unavailable or polling has not started yet.

    - `ConsecutiveFailures int64`

      Consecutive fetch failures since the last success.

    - `LastFetchedAt Time`

      When the last successful fetch completed.

      format: date-time

    - `NextPollAt Time`

      When the next fetch is scheduled. Null if paused.

      format: date-time

  - `UpdatedAt Time`

    When this issuer was last updated.

    format: date-time

  - `UpdatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that last updated this issuer.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Federation.Issuers.List(context.TODO(), anthropic.OrganizationFederationIssuerListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

### Get Federation Issuer

`client.Organization.Federation.Issuers.Get(ctx, federationIssuerID) (*FederationIssuer, error)`

**GET** `/v1/organizations/federation_issuers/{federation_issuer_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

Retrieve a federation issuer by its ID (`fdis_...`).

#### Parameters

- `federationIssuerID string` (path parameter)

  ID of the federation issuer.

#### Returns

- `type FederationIssuer`

  Registered external OIDC identity provider.

  Records an external IdP the organization trusts for the RFC 7523
  jwt-bearer grant. The `issuer_url` must match the JWT `iss` claim exactly.

  - `Type FederationIssuer`

    default: federation_issuer

  - `ID string`

    Tagged ID of the federation issuer.

  - `ArchivedAt Time`

    If set, all rules referencing this issuer reject token exchange.

    format: date-time

  - `ArchivedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that archived this issuer.

  - `CheckJTI bool`

    Whether the jwt-bearer exchange enforces JTI single-use (replay protection) for tokens from this issuer. Applies only to assertions carrying a `jti` claim; tokens without one are accepted without single-use enforcement.

  - `CreatedAt Time`

    When this issuer was created.

    format: date-time

  - `CreatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that created this issuer.

  - `IssuerURL string`

    The `iss` claim value. Incoming JWTs must match exactly.

  - `JWKS FederationIssuerJWKSUnion`

    How signing keys are obtained for signature verification.

    - `type JWKSDiscovery`

      JWKS via the issuer's OIDC discovery document.

      - `Type Discovery`

      - `CACertPEM string Optional`

        Optional custom CA (PEM) for TLS verification of the JWKS fetch.

        maxLength: 8192

      - `DiscoveryBase string Optional`

        Set when the discovery URL differs from `issuer_url`.

    - `type JWKSExplicitURL`

      JWKS fetched from a fixed endpoint.

      - `Type ExplicitURL`

      - `URL string`

        JWKS endpoint.

        minLength: 1

      - `CACertPEM string Optional`

        Optional custom CA (PEM) for TLS verification of the JWKS fetch.

        maxLength: 8192

    - `type JWKSInline`

      JWKS supplied directly; no network fetch.

      - `Type Inline`

      - `Keys []map[string]any`

        Inline JWK objects.

        minItems: 1

  - `JWKSPollingDisabledAt Time`

    If set, Anthropic's JWKS poller has paused polling for this issuer after repeated fetch failures. Re-enable by sending `jwks_polling_disabled: false` via the issuer update endpoint (POST) once the upstream JWKS endpoint is fixed. You may need a Console session for this if the issuer backs a rule with any scope other than `workspace:developer` or `workspace:inference`. See [Permissions and constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go#permissions-and-constraints).

    format: date-time

  - `MaxJWTLifetimeSeconds int64`

    Maximum allowed iat→exp spread for assertions from this issuer (1-176400 seconds, i.e. up to 49h). Assertions must carry both `iat` and `exp`; a missing `iat` is rejected.

  - `Name string`

    Admin-chosen slug identifier.

  - `PollStatus FederationIssuerPollStatus`

    Live state of Anthropic's JWKS polling for this issuer. Populated on both single-issuer retrieval and list responses, including archived issuers. Typically null for inline-key issuers (no polling), or when poll status is temporarily unavailable or polling has not started yet.

    - `ConsecutiveFailures int64`

      Consecutive fetch failures since the last success.

    - `LastFetchedAt Time`

      When the last successful fetch completed.

      format: date-time

    - `NextPollAt Time`

      When the next fetch is scheduled. Null if paused.

      format: date-time

  - `UpdatedAt Time`

    When this issuer was last updated.

    format: date-time

  - `UpdatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that last updated this issuer.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	federationIssuer, err := client.Organization.Federation.Issuers.Get(context.TODO(), "federation_issuer_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", federationIssuer.ID)
}
```

##### Response (200)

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

### Update Federation Issuer

`client.Organization.Federation.Issuers.Update(ctx, federationIssuerID, body) (*FederationIssuer, error)`

**POST** `/v1/organizations/federation_issuers/{federation_issuer_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

Partially update a federation issuer.

Setting `jwks` replaces the full JWKS shape at once. Archived issuers
cannot be updated; this returns 400. Create a new issuer instead.

To update an issuer that backs a rule with a scope other than
`workspace:developer` or `workspace:inference`, you may need a Console
session. See [Permissions and
constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go#permissions-and-constraints).

#### Parameters

- `federationIssuerID string` (path parameter)

  ID of the federation issuer to update.

- `body OrganizationFederationIssuerUpdateParams`

  - `CheckJTI param.Opt[bool] Optional`

    Whether the jwt-bearer exchange enforces JTI single-use (replay protection) for tokens from this issuer. Applies only to assertions carrying a `jti` claim; tokens without one are accepted without single-use enforcement.

  - `IssuerURL param.Opt[string] Optional`

    Replaces the `iss` claim value to match against. For discovery-mode issuers without a `discovery_base`, this is also the URL Anthropic fetches the OIDC discovery document and signing keys from, so changing it repoints the JWKS source. Changing the issuer URL to a well-known shared platform is rejected while any live rule under this issuer would not constrain tenant identity.

    minLength: 1

  - `JWKS OrganizationFederationIssuerUpdateParamsJWKSUnion Optional`

    Replaces the entire JWKS configuration.

    - `type JWKSDiscovery`

      JWKS via the issuer's OIDC discovery document.

      - `Type Discovery`

      - `CACertPEM string Optional`

        Optional custom CA (PEM) for TLS verification of the JWKS fetch.

        maxLength: 8192

      - `DiscoveryBase string Optional`

        Set when the discovery URL differs from `issuer_url`.

    - `type JWKSExplicitURL`

      JWKS fetched from a fixed endpoint.

      - `Type ExplicitURL`

      - `URL string`

        JWKS endpoint.

        minLength: 1

      - `CACertPEM string Optional`

        Optional custom CA (PEM) for TLS verification of the JWKS fetch.

        maxLength: 8192

    - `type JWKSInline`

      JWKS supplied directly; no network fetch.

      - `Type Inline`

      - `Keys []map[string]any`

        Inline JWK objects.

        minItems: 1

  - `JWKSPollingDisabled param.Opt[bool] Optional`

    Only `false` is accepted, to re-enable polling after the system pauses it. Polling is paused automatically; sending `true` is rejected.

  - `MaxJWTLifetimeSeconds param.Opt[int64] Optional`

    Maximum allowed iat→exp spread for assertions from this issuer (1-176400 seconds, i.e. up to 49h). Assertions must carry both `iat` and `exp`; a missing `iat` is rejected.

    minimum: 1, maximum: 176400

  - `Name param.Opt[string] Optional`

    Replaces the slug identifier (lowercase, digits, hyphens). Unique within the organization; a duplicate name returns 409.

    minLength: 1, maxLength: 255

#### Returns

- `type FederationIssuer`

  Registered external OIDC identity provider.

  Records an external IdP the organization trusts for the RFC 7523
  jwt-bearer grant. The `issuer_url` must match the JWT `iss` claim exactly.

  - `Type FederationIssuer`

    default: federation_issuer

  - `ID string`

    Tagged ID of the federation issuer.

  - `ArchivedAt Time`

    If set, all rules referencing this issuer reject token exchange.

    format: date-time

  - `ArchivedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that archived this issuer.

  - `CheckJTI bool`

    Whether the jwt-bearer exchange enforces JTI single-use (replay protection) for tokens from this issuer. Applies only to assertions carrying a `jti` claim; tokens without one are accepted without single-use enforcement.

  - `CreatedAt Time`

    When this issuer was created.

    format: date-time

  - `CreatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that created this issuer.

  - `IssuerURL string`

    The `iss` claim value. Incoming JWTs must match exactly.

  - `JWKS FederationIssuerJWKSUnion`

    How signing keys are obtained for signature verification.

    - `type JWKSDiscovery`

      JWKS via the issuer's OIDC discovery document.

      - `Type Discovery`

      - `CACertPEM string Optional`

        Optional custom CA (PEM) for TLS verification of the JWKS fetch.

        maxLength: 8192

      - `DiscoveryBase string Optional`

        Set when the discovery URL differs from `issuer_url`.

    - `type JWKSExplicitURL`

      JWKS fetched from a fixed endpoint.

      - `Type ExplicitURL`

      - `URL string`

        JWKS endpoint.

        minLength: 1

      - `CACertPEM string Optional`

        Optional custom CA (PEM) for TLS verification of the JWKS fetch.

        maxLength: 8192

    - `type JWKSInline`

      JWKS supplied directly; no network fetch.

      - `Type Inline`

      - `Keys []map[string]any`

        Inline JWK objects.

        minItems: 1

  - `JWKSPollingDisabledAt Time`

    If set, Anthropic's JWKS poller has paused polling for this issuer after repeated fetch failures. Re-enable by sending `jwks_polling_disabled: false` via the issuer update endpoint (POST) once the upstream JWKS endpoint is fixed. You may need a Console session for this if the issuer backs a rule with any scope other than `workspace:developer` or `workspace:inference`. See [Permissions and constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go#permissions-and-constraints).

    format: date-time

  - `MaxJWTLifetimeSeconds int64`

    Maximum allowed iat→exp spread for assertions from this issuer (1-176400 seconds, i.e. up to 49h). Assertions must carry both `iat` and `exp`; a missing `iat` is rejected.

  - `Name string`

    Admin-chosen slug identifier.

  - `PollStatus FederationIssuerPollStatus`

    Live state of Anthropic's JWKS polling for this issuer. Populated on both single-issuer retrieval and list responses, including archived issuers. Typically null for inline-key issuers (no polling), or when poll status is temporarily unavailable or polling has not started yet.

    - `ConsecutiveFailures int64`

      Consecutive fetch failures since the last success.

    - `LastFetchedAt Time`

      When the last successful fetch completed.

      format: date-time

    - `NextPollAt Time`

      When the next fetch is scheduled. Null if paused.

      format: date-time

  - `UpdatedAt Time`

    When this issuer was last updated.

    format: date-time

  - `UpdatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that last updated this issuer.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	federationIssuer, err := client.Organization.Federation.Issuers.Update(
		context.TODO(),
		"federation_issuer_id",
		anthropic.OrganizationFederationIssuerUpdateParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", federationIssuer.ID)
}
```

##### Response (200)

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

### Archive Federation Issuer

`client.Organization.Federation.Issuers.Archive(ctx, federationIssuerID) (*FederationIssuer, error)`

**POST** `/v1/organizations/federation_issuers/{federation_issuer_id}/archive`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

Archive a federation issuer.

Idempotent; re-archiving returns the issuer with its original
`archived_at`. Rejected with 400 if any live (non-archived) federation
rule still references the issuer; archive those rules first (a rule's
issuer cannot be changed), or recreate them against another issuer.

#### Parameters

- `federationIssuerID string` (path parameter)

  ID of the federation issuer to archive.

#### Returns

- `type FederationIssuer`

  Registered external OIDC identity provider.

  Records an external IdP the organization trusts for the RFC 7523
  jwt-bearer grant. The `issuer_url` must match the JWT `iss` claim exactly.

  - `Type FederationIssuer`

    default: federation_issuer

  - `ID string`

    Tagged ID of the federation issuer.

  - `ArchivedAt Time`

    If set, all rules referencing this issuer reject token exchange.

    format: date-time

  - `ArchivedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that archived this issuer.

  - `CheckJTI bool`

    Whether the jwt-bearer exchange enforces JTI single-use (replay protection) for tokens from this issuer. Applies only to assertions carrying a `jti` claim; tokens without one are accepted without single-use enforcement.

  - `CreatedAt Time`

    When this issuer was created.

    format: date-time

  - `CreatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that created this issuer.

  - `IssuerURL string`

    The `iss` claim value. Incoming JWTs must match exactly.

  - `JWKS FederationIssuerJWKSUnion`

    How signing keys are obtained for signature verification.

    - `type JWKSDiscovery`

      JWKS via the issuer's OIDC discovery document.

      - `Type Discovery`

      - `CACertPEM string Optional`

        Optional custom CA (PEM) for TLS verification of the JWKS fetch.

        maxLength: 8192

      - `DiscoveryBase string Optional`

        Set when the discovery URL differs from `issuer_url`.

    - `type JWKSExplicitURL`

      JWKS fetched from a fixed endpoint.

      - `Type ExplicitURL`

      - `URL string`

        JWKS endpoint.

        minLength: 1

      - `CACertPEM string Optional`

        Optional custom CA (PEM) for TLS verification of the JWKS fetch.

        maxLength: 8192

    - `type JWKSInline`

      JWKS supplied directly; no network fetch.

      - `Type Inline`

      - `Keys []map[string]any`

        Inline JWK objects.

        minItems: 1

  - `JWKSPollingDisabledAt Time`

    If set, Anthropic's JWKS poller has paused polling for this issuer after repeated fetch failures. Re-enable by sending `jwks_polling_disabled: false` via the issuer update endpoint (POST) once the upstream JWKS endpoint is fixed. You may need a Console session for this if the issuer backs a rule with any scope other than `workspace:developer` or `workspace:inference`. See [Permissions and constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go#permissions-and-constraints).

    format: date-time

  - `MaxJWTLifetimeSeconds int64`

    Maximum allowed iat→exp spread for assertions from this issuer (1-176400 seconds, i.e. up to 49h). Assertions must carry both `iat` and `exp`; a missing `iat` is rejected.

  - `Name string`

    Admin-chosen slug identifier.

  - `PollStatus FederationIssuerPollStatus`

    Live state of Anthropic's JWKS polling for this issuer. Populated on both single-issuer retrieval and list responses, including archived issuers. Typically null for inline-key issuers (no polling), or when poll status is temporarily unavailable or polling has not started yet.

    - `ConsecutiveFailures int64`

      Consecutive fetch failures since the last success.

    - `LastFetchedAt Time`

      When the last successful fetch completed.

      format: date-time

    - `NextPollAt Time`

      When the next fetch is scheduled. Null if paused.

      format: date-time

  - `UpdatedAt Time`

    When this issuer was last updated.

    format: date-time

  - `UpdatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that last updated this issuer.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	federationIssuer, err := client.Organization.Federation.Issuers.Archive(context.TODO(), "federation_issuer_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", federationIssuer.ID)
}
```

##### Response (200)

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

## Organization › Federation › Rules

### Create Federation Rule

`client.Organization.Federation.Rules.New(ctx, body) (*FederationRule, error)`

**POST** `/v1/organizations/federation_rules`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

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
constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go#permissions-and-constraints).

#### Parameters

- `body OrganizationFederationRuleNewParams`

  - `IssuerID string`

    Tagged ID of the federation issuer.

  - `Match FederationRuleMatchParam`

    Conditions the verified JWT must satisfy for this rule to apply. At least one of `subject_prefix` (other than a wildcard-only value like `*`), `claims`, or `condition` is required; `audience` alone is not sufficient, and neither is an `iss` entry in `claims` that equals the issuer's own `issuer_url`.

  - `Name string`

    Slug identifier (lowercase, digits, hyphens). Unique within the organization; a duplicate name returns 409.

    minLength: 1, maxLength: 255

  - `OAuthScope string`

    Space-separated OAuth scopes. With an OAuth token, you can set `workspace:developer` or `workspace:inference`. To set other scopes, such as `org:admin`, you may need a Console session. See [Permissions and constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go#permissions-and-constraints).

    minLength: 1

  - `Target ServiceAccountTargetParam`

    Identity that tokens minted via this rule act as. Currently always a `service_account` target.

  - `AppliesToAllWorkspaces param.Opt[bool] Optional`

    When true, enable this rule for every workspace in the org (including workspaces created later).

  - `Description param.Opt[string] Optional`

    Optional free-text description.

    maxLength: 2000

  - `TokenLifetimeSeconds param.Opt[int64] Optional`

    Lifetime in seconds for access tokens minted via this rule (60-86400). Defaults to 3600 (1h). Minted tokens are capped at `max(60, min(this value, 2 × remaining assertion validity))` seconds.

    minimum: 60, maximum: 86400

  - `WorkspaceID param.Opt[string] Optional`

    Tagged ID of the workspace to enable this rule for. Required unless `applies_to_all_workspaces` is true. Additional workspaces can be added via the `/federation_rules/{federation_rule_id}/workspaces` sub-resource.

#### Returns

- `type FederationRule`

  Authorization rule binding an external OIDC identity to Anthropic.

  Evaluates the match conditions and mints an OAuth access token for the
  resolved target, scoped to a single workspace where the rule is enabled
  (chosen by the caller at exchange time when the rule is enabled for more
  than one). For rules enabled via `workspace_ids` or
  `applies_to_all_workspaces`, the target service account must be a member
  of that workspace (it is implicitly a member of the default workspace);
  rules carrying only the legacy `workspace_id` binding do not enforce
  this.

  - `Type FederationRule`

    default: federation_rule

  - `ID string`

    Tagged ID of the federation rule.

  - `AppliesToAllWorkspaces bool`

    When true, this rule is enabled for every workspace in the org (including ones created after the rule). `workspace_ids` is ignored at exchange time.

  - `ArchivedAt Time`

    If set, this rule is archived and rejects token exchange.

    format: date-time

  - `ArchivedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that archived this rule.

  - `CreatedAt Time`

    When this rule was created.

    format: date-time

  - `CreatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that created this rule.

  - `Description string`

    Optional free-text description.

  - `IssuerID string`

    Tagged ID of the issuer whose tokens this rule accepts.

  - `IssuerName string`

    Issuer's display name at read time.

  - `Match FederationRuleMatch`

    Conditions the verified JWT must satisfy for this rule to apply. All populated matcher fields must pass.

    - `Audience string Optional`

      Exact match against the `aud` claim (any element if array). When omitted, the JWT's `aud` must still equal Anthropic's expected audience for the issuer; setting this field overrides that default.

      maxLength: 1024

    - `Claims map[string]string Optional`

      Exact-match `{claim: value}` pairs against top-level claims. Only string-valued claims can be matched; use `condition` for non-string claims.

    - `Condition string Optional`

      CEL expression over claims for logic the structural fields can't express. Must evaluate to a boolean and may reference only the `claims` variable; a constant-true expression (such as `true`) is rejected with 400.

      maxLength: 4096

    - `SubjectPrefix string Optional`

      Match the verified JWT `sub` claim. Exact match unless the value ends with `*`, in which case it is a prefix match. Example: `repo:my-org/my-repo:ref:refs/heads/main`.

      maxLength: 1024

  - `Name string`

    Admin-chosen slug identifier.

  - `OAuthScope string`

    Space-separated OAuth scopes granted on the minted token.

  - `Target ServiceAccountTarget`

    What this rule targets. Check `type` before reading the other fields. Tokens minted via a rule whose target `type` is `service_account` act as that service account.

    - `Type ServiceAccount`

    - `ServiceAccountID string`

      Tagged ID of the service account to mint tokens for.

    - `ServiceAccountName string Optional`

      Service account's display name at read time. Ignored on writes.

  - `TokenLifetimeSeconds int64`

    Lifetime in seconds of access tokens minted via this rule. Minted tokens are capped at `max(60, min(this value, 2 × remaining assertion validity))` seconds.

  - `UpdatedAt Time`

    When this rule was last updated.

    format: date-time

  - `UpdatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that last updated this rule.

  - `WorkspaceIDs []string`

    Tagged IDs of the workspaces this rule is enabled for. May be empty for older rules that only carry the legacy `workspace_id` binding. Ignored at exchange time when `applies_to_all_workspaces` is true (the list may still be non-empty).

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	federationRule, err := client.Organization.Federation.Rules.New(context.TODO(), anthropic.OrganizationFederationRuleNewParams{
		IssuerID:   "fdis_01SDCCSbTxrXDpWc1phhtcfK",
		Match:      anthropic.FederationRuleMatchParam{},
		Name:       "prod-deploy-pipeline",
		OAuthScope: "workspace:developer",
		Target: anthropic.ServiceAccountTargetParam{
			ServiceAccountID: "svac_01SDCCSbTxrXDpWc1phhtcfK",
		},
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", federationRule.ID)
}
```

##### Response (200)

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

### List Federation Rules

`client.Organization.Federation.Rules.List(ctx, query) (*PageCursor[FederationRule], error)`

**GET** `/v1/organizations/federation_rules`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

List federation rules in your organization.

Optionally filter by issuer with `issuer_id`. Archived rules are excluded
unless `include_archived=true`.

#### Parameters

- `query OrganizationFederationRuleListParams`

  - `IncludeArchived param.Opt[bool] Optional` (query parameter)

    Include archived resources. Defaults to false.

  - `IssuerID param.Opt[string] Optional` (query parameter)

    Filter to rules referencing this federation issuer.

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of results per page.

    minimum: 1, maximum: 100

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page`.

#### Returns

- `type FederationRule`

  Authorization rule binding an external OIDC identity to Anthropic.

  Evaluates the match conditions and mints an OAuth access token for the
  resolved target, scoped to a single workspace where the rule is enabled
  (chosen by the caller at exchange time when the rule is enabled for more
  than one). For rules enabled via `workspace_ids` or
  `applies_to_all_workspaces`, the target service account must be a member
  of that workspace (it is implicitly a member of the default workspace);
  rules carrying only the legacy `workspace_id` binding do not enforce
  this.

  - `Type FederationRule`

    default: federation_rule

  - `ID string`

    Tagged ID of the federation rule.

  - `AppliesToAllWorkspaces bool`

    When true, this rule is enabled for every workspace in the org (including ones created after the rule). `workspace_ids` is ignored at exchange time.

  - `ArchivedAt Time`

    If set, this rule is archived and rejects token exchange.

    format: date-time

  - `ArchivedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that archived this rule.

  - `CreatedAt Time`

    When this rule was created.

    format: date-time

  - `CreatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that created this rule.

  - `Description string`

    Optional free-text description.

  - `IssuerID string`

    Tagged ID of the issuer whose tokens this rule accepts.

  - `IssuerName string`

    Issuer's display name at read time.

  - `Match FederationRuleMatch`

    Conditions the verified JWT must satisfy for this rule to apply. All populated matcher fields must pass.

    - `Audience string Optional`

      Exact match against the `aud` claim (any element if array). When omitted, the JWT's `aud` must still equal Anthropic's expected audience for the issuer; setting this field overrides that default.

      maxLength: 1024

    - `Claims map[string]string Optional`

      Exact-match `{claim: value}` pairs against top-level claims. Only string-valued claims can be matched; use `condition` for non-string claims.

    - `Condition string Optional`

      CEL expression over claims for logic the structural fields can't express. Must evaluate to a boolean and may reference only the `claims` variable; a constant-true expression (such as `true`) is rejected with 400.

      maxLength: 4096

    - `SubjectPrefix string Optional`

      Match the verified JWT `sub` claim. Exact match unless the value ends with `*`, in which case it is a prefix match. Example: `repo:my-org/my-repo:ref:refs/heads/main`.

      maxLength: 1024

  - `Name string`

    Admin-chosen slug identifier.

  - `OAuthScope string`

    Space-separated OAuth scopes granted on the minted token.

  - `Target ServiceAccountTarget`

    What this rule targets. Check `type` before reading the other fields. Tokens minted via a rule whose target `type` is `service_account` act as that service account.

    - `Type ServiceAccount`

    - `ServiceAccountID string`

      Tagged ID of the service account to mint tokens for.

    - `ServiceAccountName string Optional`

      Service account's display name at read time. Ignored on writes.

  - `TokenLifetimeSeconds int64`

    Lifetime in seconds of access tokens minted via this rule. Minted tokens are capped at `max(60, min(this value, 2 × remaining assertion validity))` seconds.

  - `UpdatedAt Time`

    When this rule was last updated.

    format: date-time

  - `UpdatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that last updated this rule.

  - `WorkspaceIDs []string`

    Tagged IDs of the workspaces this rule is enabled for. May be empty for older rules that only carry the legacy `workspace_id` binding. Ignored at exchange time when `applies_to_all_workspaces` is true (the list may still be non-empty).

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Federation.Rules.List(context.TODO(), anthropic.OrganizationFederationRuleListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

### Get Federation Rule

`client.Organization.Federation.Rules.Get(ctx, federationRuleID) (*FederationRule, error)`

**GET** `/v1/organizations/federation_rules/{federation_rule_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

Retrieve a federation rule by its ID (`fdrl_...`).

#### Parameters

- `federationRuleID string` (path parameter)

  ID of the federation rule.

#### Returns

- `type FederationRule`

  Authorization rule binding an external OIDC identity to Anthropic.

  Evaluates the match conditions and mints an OAuth access token for the
  resolved target, scoped to a single workspace where the rule is enabled
  (chosen by the caller at exchange time when the rule is enabled for more
  than one). For rules enabled via `workspace_ids` or
  `applies_to_all_workspaces`, the target service account must be a member
  of that workspace (it is implicitly a member of the default workspace);
  rules carrying only the legacy `workspace_id` binding do not enforce
  this.

  - `Type FederationRule`

    default: federation_rule

  - `ID string`

    Tagged ID of the federation rule.

  - `AppliesToAllWorkspaces bool`

    When true, this rule is enabled for every workspace in the org (including ones created after the rule). `workspace_ids` is ignored at exchange time.

  - `ArchivedAt Time`

    If set, this rule is archived and rejects token exchange.

    format: date-time

  - `ArchivedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that archived this rule.

  - `CreatedAt Time`

    When this rule was created.

    format: date-time

  - `CreatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that created this rule.

  - `Description string`

    Optional free-text description.

  - `IssuerID string`

    Tagged ID of the issuer whose tokens this rule accepts.

  - `IssuerName string`

    Issuer's display name at read time.

  - `Match FederationRuleMatch`

    Conditions the verified JWT must satisfy for this rule to apply. All populated matcher fields must pass.

    - `Audience string Optional`

      Exact match against the `aud` claim (any element if array). When omitted, the JWT's `aud` must still equal Anthropic's expected audience for the issuer; setting this field overrides that default.

      maxLength: 1024

    - `Claims map[string]string Optional`

      Exact-match `{claim: value}` pairs against top-level claims. Only string-valued claims can be matched; use `condition` for non-string claims.

    - `Condition string Optional`

      CEL expression over claims for logic the structural fields can't express. Must evaluate to a boolean and may reference only the `claims` variable; a constant-true expression (such as `true`) is rejected with 400.

      maxLength: 4096

    - `SubjectPrefix string Optional`

      Match the verified JWT `sub` claim. Exact match unless the value ends with `*`, in which case it is a prefix match. Example: `repo:my-org/my-repo:ref:refs/heads/main`.

      maxLength: 1024

  - `Name string`

    Admin-chosen slug identifier.

  - `OAuthScope string`

    Space-separated OAuth scopes granted on the minted token.

  - `Target ServiceAccountTarget`

    What this rule targets. Check `type` before reading the other fields. Tokens minted via a rule whose target `type` is `service_account` act as that service account.

    - `Type ServiceAccount`

    - `ServiceAccountID string`

      Tagged ID of the service account to mint tokens for.

    - `ServiceAccountName string Optional`

      Service account's display name at read time. Ignored on writes.

  - `TokenLifetimeSeconds int64`

    Lifetime in seconds of access tokens minted via this rule. Minted tokens are capped at `max(60, min(this value, 2 × remaining assertion validity))` seconds.

  - `UpdatedAt Time`

    When this rule was last updated.

    format: date-time

  - `UpdatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that last updated this rule.

  - `WorkspaceIDs []string`

    Tagged IDs of the workspaces this rule is enabled for. May be empty for older rules that only carry the legacy `workspace_id` binding. Ignored at exchange time when `applies_to_all_workspaces` is true (the list may still be non-empty).

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	federationRule, err := client.Organization.Federation.Rules.Get(context.TODO(), "federation_rule_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", federationRule.ID)
}
```

##### Response (200)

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

### Update Federation Rule

`client.Organization.Federation.Rules.Update(ctx, federationRuleID, body) (*FederationRule, error)`

**POST** `/v1/organizations/federation_rules/{federation_rule_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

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
constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go#permissions-and-constraints).

#### Parameters

- `federationRuleID string` (path parameter)

  ID of the federation rule to update.

- `body OrganizationFederationRuleUpdateParams`

  - `AppliesToAllWorkspaces param.Opt[bool] Optional`

    When true, enables this rule for every workspace in the org (including workspaces created later). Setting `false` is rejected with 400 if no workspace would remain enabled; a rule with only a legacy `workspace_id` binding continues to mint.

  - `Description param.Opt[string] Optional`

    Replaces the description. Omit to leave unchanged; send `null` to clear (the field is stored as an empty string).

    maxLength: 2000

  - `Match FederationRuleMatchParam Optional`

    Replaces the entire match object. All populated matcher fields must pass.

  - `Name param.Opt[string] Optional`

    Replaces the slug identifier (lowercase, digits, hyphens). Unique within the organization; a duplicate name returns 409.

    minLength: 1, maxLength: 255

  - `OAuthScope param.Opt[string] Optional`

    Replaces the space-separated OAuth scopes granted on minted tokens. With an OAuth token, you can set `workspace:developer` or `workspace:inference`. To set other scopes, such as `org:admin`, you may need a Console session. See [Permissions and constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go#permissions-and-constraints).

    minLength: 1

  - `Target ServiceAccountTargetParam Optional`

    Replaces the entire target object. Currently always a `service_account` target.

  - `TokenLifetimeSeconds param.Opt[int64] Optional`

    Replaces the lifetime in seconds for access tokens minted via this rule (60-86400). Minted tokens are capped at `max(60, min(this value, 2 × remaining assertion validity))` seconds.

    minimum: 60, maximum: 86400

  - `WorkspaceID param.Opt[string] Optional`

    Replaces the existing single workspace enablement (the previous one is removed). Rejected with 400 if the rule is enabled for more than one workspace; use the `/federation_rules/{federation_rule_id}/workspaces` sub-resource instead.

#### Returns

- `type FederationRule`

  Authorization rule binding an external OIDC identity to Anthropic.

  Evaluates the match conditions and mints an OAuth access token for the
  resolved target, scoped to a single workspace where the rule is enabled
  (chosen by the caller at exchange time when the rule is enabled for more
  than one). For rules enabled via `workspace_ids` or
  `applies_to_all_workspaces`, the target service account must be a member
  of that workspace (it is implicitly a member of the default workspace);
  rules carrying only the legacy `workspace_id` binding do not enforce
  this.

  - `Type FederationRule`

    default: federation_rule

  - `ID string`

    Tagged ID of the federation rule.

  - `AppliesToAllWorkspaces bool`

    When true, this rule is enabled for every workspace in the org (including ones created after the rule). `workspace_ids` is ignored at exchange time.

  - `ArchivedAt Time`

    If set, this rule is archived and rejects token exchange.

    format: date-time

  - `ArchivedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that archived this rule.

  - `CreatedAt Time`

    When this rule was created.

    format: date-time

  - `CreatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that created this rule.

  - `Description string`

    Optional free-text description.

  - `IssuerID string`

    Tagged ID of the issuer whose tokens this rule accepts.

  - `IssuerName string`

    Issuer's display name at read time.

  - `Match FederationRuleMatch`

    Conditions the verified JWT must satisfy for this rule to apply. All populated matcher fields must pass.

    - `Audience string Optional`

      Exact match against the `aud` claim (any element if array). When omitted, the JWT's `aud` must still equal Anthropic's expected audience for the issuer; setting this field overrides that default.

      maxLength: 1024

    - `Claims map[string]string Optional`

      Exact-match `{claim: value}` pairs against top-level claims. Only string-valued claims can be matched; use `condition` for non-string claims.

    - `Condition string Optional`

      CEL expression over claims for logic the structural fields can't express. Must evaluate to a boolean and may reference only the `claims` variable; a constant-true expression (such as `true`) is rejected with 400.

      maxLength: 4096

    - `SubjectPrefix string Optional`

      Match the verified JWT `sub` claim. Exact match unless the value ends with `*`, in which case it is a prefix match. Example: `repo:my-org/my-repo:ref:refs/heads/main`.

      maxLength: 1024

  - `Name string`

    Admin-chosen slug identifier.

  - `OAuthScope string`

    Space-separated OAuth scopes granted on the minted token.

  - `Target ServiceAccountTarget`

    What this rule targets. Check `type` before reading the other fields. Tokens minted via a rule whose target `type` is `service_account` act as that service account.

    - `Type ServiceAccount`

    - `ServiceAccountID string`

      Tagged ID of the service account to mint tokens for.

    - `ServiceAccountName string Optional`

      Service account's display name at read time. Ignored on writes.

  - `TokenLifetimeSeconds int64`

    Lifetime in seconds of access tokens minted via this rule. Minted tokens are capped at `max(60, min(this value, 2 × remaining assertion validity))` seconds.

  - `UpdatedAt Time`

    When this rule was last updated.

    format: date-time

  - `UpdatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that last updated this rule.

  - `WorkspaceIDs []string`

    Tagged IDs of the workspaces this rule is enabled for. May be empty for older rules that only carry the legacy `workspace_id` binding. Ignored at exchange time when `applies_to_all_workspaces` is true (the list may still be non-empty).

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	federationRule, err := client.Organization.Federation.Rules.Update(
		context.TODO(),
		"federation_rule_id",
		anthropic.OrganizationFederationRuleUpdateParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", federationRule.ID)
}
```

##### Response (200)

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

### Archive Federation Rule

`client.Organization.Federation.Rules.Archive(ctx, federationRuleID) (*FederationRule, error)`

**POST** `/v1/organizations/federation_rules/{federation_rule_id}/archive`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

Archive a federation rule.

Token exchange through this rule stops immediately. Idempotent;
re-archiving returns the rule with its original `archived_at`. Archiving
clears the rule's workspace targeting (`workspace_id` and
`workspace_ids` are emptied). Tokens already minted before archive
remain valid until they expire. With an OAuth token, you can
manage rules whose `oauth_scope` is `workspace:developer` or
`workspace:inference`. For other scopes, you may need a Console session. See
[Permissions and
constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go#permissions-and-constraints).

#### Parameters

- `federationRuleID string` (path parameter)

  ID of the federation rule to archive.

#### Returns

- `type FederationRule`

  Authorization rule binding an external OIDC identity to Anthropic.

  Evaluates the match conditions and mints an OAuth access token for the
  resolved target, scoped to a single workspace where the rule is enabled
  (chosen by the caller at exchange time when the rule is enabled for more
  than one). For rules enabled via `workspace_ids` or
  `applies_to_all_workspaces`, the target service account must be a member
  of that workspace (it is implicitly a member of the default workspace);
  rules carrying only the legacy `workspace_id` binding do not enforce
  this.

  - `Type FederationRule`

    default: federation_rule

  - `ID string`

    Tagged ID of the federation rule.

  - `AppliesToAllWorkspaces bool`

    When true, this rule is enabled for every workspace in the org (including ones created after the rule). `workspace_ids` is ignored at exchange time.

  - `ArchivedAt Time`

    If set, this rule is archived and rejects token exchange.

    format: date-time

  - `ArchivedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that archived this rule.

  - `CreatedAt Time`

    When this rule was created.

    format: date-time

  - `CreatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that created this rule.

  - `Description string`

    Optional free-text description.

  - `IssuerID string`

    Tagged ID of the issuer whose tokens this rule accepts.

  - `IssuerName string`

    Issuer's display name at read time.

  - `Match FederationRuleMatch`

    Conditions the verified JWT must satisfy for this rule to apply. All populated matcher fields must pass.

    - `Audience string Optional`

      Exact match against the `aud` claim (any element if array). When omitted, the JWT's `aud` must still equal Anthropic's expected audience for the issuer; setting this field overrides that default.

      maxLength: 1024

    - `Claims map[string]string Optional`

      Exact-match `{claim: value}` pairs against top-level claims. Only string-valued claims can be matched; use `condition` for non-string claims.

    - `Condition string Optional`

      CEL expression over claims for logic the structural fields can't express. Must evaluate to a boolean and may reference only the `claims` variable; a constant-true expression (such as `true`) is rejected with 400.

      maxLength: 4096

    - `SubjectPrefix string Optional`

      Match the verified JWT `sub` claim. Exact match unless the value ends with `*`, in which case it is a prefix match. Example: `repo:my-org/my-repo:ref:refs/heads/main`.

      maxLength: 1024

  - `Name string`

    Admin-chosen slug identifier.

  - `OAuthScope string`

    Space-separated OAuth scopes granted on the minted token.

  - `Target ServiceAccountTarget`

    What this rule targets. Check `type` before reading the other fields. Tokens minted via a rule whose target `type` is `service_account` act as that service account.

    - `Type ServiceAccount`

    - `ServiceAccountID string`

      Tagged ID of the service account to mint tokens for.

    - `ServiceAccountName string Optional`

      Service account's display name at read time. Ignored on writes.

  - `TokenLifetimeSeconds int64`

    Lifetime in seconds of access tokens minted via this rule. Minted tokens are capped at `max(60, min(this value, 2 × remaining assertion validity))` seconds.

  - `UpdatedAt Time`

    When this rule was last updated.

    format: date-time

  - `UpdatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that last updated this rule.

  - `WorkspaceIDs []string`

    Tagged IDs of the workspaces this rule is enabled for. May be empty for older rules that only carry the legacy `workspace_id` binding. Ignored at exchange time when `applies_to_all_workspaces` is true (the list may still be non-empty).

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	federationRule, err := client.Organization.Federation.Rules.Archive(context.TODO(), "federation_rule_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", federationRule.ID)
}
```

##### Response (200)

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

## Organization › Federation › Rules › Workspaces

### Add Federation Rule Workspace

`client.Organization.Federation.Rules.Workspaces.Add(ctx, federationRuleID, body) (*FederationRuleWorkspace, error)`

**POST** `/v1/organizations/federation_rules/{federation_rule_id}/workspaces`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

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
constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go#permissions-and-constraints).

#### Parameters

- `federationRuleID string` (path parameter)

  ID of the federation rule.

- `body OrganizationFederationRuleWorkspaceAddParams`

  - `WorkspaceID string`

    Tagged ID of the workspace to enable this rule for.

#### Returns

- `type FederationRuleWorkspace`

  - `Type FederationRuleWorkspace`

    default: federation_rule_workspace

  - `CreatedAt Time`

    When this workspace was enabled for the rule.

    format: date-time

  - `CreatedByActorID string`

    Tagged ID (`user_...` or `svac_...`) of the actor that enabled this workspace for the rule, if known.

  - `FederationRuleID string`

    Tagged ID of the federation rule.

  - `WorkspaceID string`

    Tagged ID of the workspace this rule is enabled for.

  - `WorkspaceName string`

    Workspace display name. Populated when listing; null in the enable response.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	federationRuleWorkspace, err := client.Organization.Federation.Rules.Workspaces.Add(
		context.TODO(),
		"federation_rule_id",
		anthropic.OrganizationFederationRuleWorkspaceAddParams{
			WorkspaceID: "wrkspc_01AbCdEfGhJkLmNpQrStUvWx",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", federationRuleWorkspace.CreatedByActorID)
}
```

##### Response (200)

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

### List Federation Rule Workspaces

`client.Organization.Federation.Rules.Workspaces.List(ctx, federationRuleID, query) (*PageCursor[FederationRuleWorkspace], error)`

**GET** `/v1/organizations/federation_rules/{federation_rule_id}/workspaces`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

List workspaces where this federation rule is enabled.

Returns all workspace enablements in a single response; the `limit` and
`page` parameters are accepted but have no effect, and `next_page` is
always `null`. Returns explicit per-workspace enablements only; for
rules with `applies_to_all_workspaces` or a legacy single
`workspace_id`, check those fields on the rule itself.

#### Parameters

- `federationRuleID string` (path parameter)

  ID of the federation rule.

- `query OrganizationFederationRuleWorkspaceListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of results per page.

    minimum: 1, maximum: 100

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page`.

#### Returns

- `type FederationRuleWorkspace`

  - `Type FederationRuleWorkspace`

    default: federation_rule_workspace

  - `CreatedAt Time`

    When this workspace was enabled for the rule.

    format: date-time

  - `CreatedByActorID string`

    Tagged ID (`user_...` or `svac_...`) of the actor that enabled this workspace for the rule, if known.

  - `FederationRuleID string`

    Tagged ID of the federation rule.

  - `WorkspaceID string`

    Tagged ID of the workspace this rule is enabled for.

  - `WorkspaceName string`

    Workspace display name. Populated when listing; null in the enable response.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Federation.Rules.Workspaces.List(
		context.TODO(),
		"federation_rule_id",
		anthropic.OrganizationFederationRuleWorkspaceListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

### Remove Federation Rule Workspace

`client.Organization.Federation.Rules.Workspaces.Remove(ctx, workspaceID, body) (*OrganizationFederationRuleWorkspaceRemoveResponse, error)`

**DELETE** `/v1/organizations/federation_rules/{federation_rule_id}/workspaces/{workspace_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

Disable a federation rule for a workspace.

Idempotent; succeeds even if the enablement was already removed. With an
OAuth token, you can manage rules whose `oauth_scope` is
`workspace:developer` or `workspace:inference`. For other scopes, you may
need a Console session. See [Permissions and
constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go#permissions-and-constraints).

#### Parameters

- `workspaceID string` (path parameter)

  ID of the workspace to disable for.

- `body OrganizationFederationRuleWorkspaceRemoveParams`

  - `FederationRuleID string` (path parameter)

    ID of the federation rule.

#### Returns

- `type OrganizationFederationRuleWorkspaceRemoveResponse`

  - `Type FederationRuleWorkspaceDeleted`

    default: federation_rule_workspace_deleted

  - `FederationRuleID string`

    Tagged ID of the federation rule.

  - `WorkspaceID string`

    Tagged ID of the workspace named in the delete request. Removal is idempotent.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	workspace, err := client.Organization.Federation.Rules.Workspaces.Remove(
		context.TODO(),
		"workspace_id",
		anthropic.OrganizationFederationRuleWorkspaceRemoveParams{
			FederationRuleID: "federation_rule_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", workspace.FederationRuleID)
}
```

##### Response (200)

```json
{
  "federation_rule_id": "federation_rule_id",
  "type": "federation_rule_workspace_deleted",
  "workspace_id": "workspace_id"
}
```

## Organization › Invites

### Create Invite

`client.Organization.Invites.New(ctx, body) (*OrganizationInvite, error)`

**POST** `/v1/organizations/invites`

Invite a user to join the organization by email.

On plans that draw members from a finite pool of purchased seats, the invite automatically consumes a seat from the lowest tier with availability; there is no seat-tier parameter. When no seat is free the request fails with a 400 error rather than purchasing a seat.

#### Parameters

- `body OrganizationInviteNewParams`

  - `Email string`

    Email of the User.

    format: email

  - `Role OrganizationInviteNewParamsRole`

    Role for the invited User.

    The accepted values depend on the organization type. Console and API organizations accept `user`, `developer`, `billing`, and `claude_code_user`; `admin` cannot be assigned through the API. Claude Enterprise organizations accept `user` and `managed`; inviting with the `managed` role requires the `write:rbac_groups` scope in addition to `write:members`.

    - `const OrganizationInviteNewParamsRoleBilling OrganizationInviteNewParamsRole = "billing"`

    - `const OrganizationInviteNewParamsRoleClaudeCodeUser OrganizationInviteNewParamsRole = "claude_code_user"`

    - `const OrganizationInviteNewParamsRoleDeveloper OrganizationInviteNewParamsRole = "developer"`

    - `const OrganizationInviteNewParamsRoleManaged OrganizationInviteNewParamsRole = "managed"`

    - `const OrganizationInviteNewParamsRoleUser OrganizationInviteNewParamsRole = "user"`

  - `RBACGroupIDs []string Optional`

    RBAC group IDs to assign to the User when the Invite is accepted. A non-empty array is accepted only for a Claude Enterprise organization with RBAC groups, and requires the key to carry the `write:rbac_groups` scope.

    maxItems: 100

#### Returns

- `type OrganizationInvite`

  - `Type Invite`

    Object type.

    For Invites, this is always `"invite"`.

    default: invite

  - `ID string`

    ID of the Invite.

  - `AcceptedAt Time`

    RFC 3339 datetime string indicating when the Invite was accepted, or null.

    format: date-time

  - `Email string`

    Email of the User being invited.

  - `ExpiresAt Time`

    RFC 3339 datetime string indicating when the Invite expires.

    format: date-time

  - `InvitedAt Time`

    RFC 3339 datetime string indicating when the Invite was created.

    format: date-time

  - `RBACGroupIDs []string`

    RBAC group IDs recorded on the Invite (Claude Enterprise organizations), to be assigned to the User when the Invite is accepted. `[]` when none.

  - `Role OrganizationRole`

    Organization role of the User.

    - `const OrganizationRoleAdmin OrganizationRole = "admin"`

    - `const OrganizationRoleBilling OrganizationRole = "billing"`

    - `const OrganizationRoleClaudeCodeUser OrganizationRole = "claude_code_user"`

    - `const OrganizationRoleDeveloper OrganizationRole = "developer"`

    - `const OrganizationRoleManaged OrganizationRole = "managed"`

    - `const OrganizationRoleMembershipAdmin OrganizationRole = "membership_admin"`

    - `const OrganizationRoleOwner OrganizationRole = "owner"`

    - `const OrganizationRolePrimaryOwner OrganizationRole = "primary_owner"`

    - `const OrganizationRoleUser OrganizationRole = "user"`

  - `Status OrganizationInviteStatus`

    Status of the Invite.

    - `const OrganizationInviteStatusAccepted OrganizationInviteStatus = "accepted"`

    - `const OrganizationInviteStatusDeleted OrganizationInviteStatus = "deleted"`

    - `const OrganizationInviteStatusExpired OrganizationInviteStatus = "expired"`

    - `const OrganizationInviteStatusPending OrganizationInviteStatus = "pending"`

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeAlreadyMember` (HTTP status 400, error code `already_member`)

  The email address already belongs to a user in the organization. The message names the user.

- `ErrorCodeCannotInviteEmailsWithUnverifiedDomains` (HTTP status 400, error code `cannot_invite_emails_with_unverified_domains`)

  The email address's domain is not one of the verified domains of the organization's parent organization.

- `ErrorCodeEmailDomainNotAllowed` (HTTP status 400, error code `email_domain_not_allowed`)

  The organization restricts invites to an allowed list of email domains, and the list is empty or does not include the email address's domain.

- `ErrorCodeInviteAlreadyExists` (HTTP status 400, error code `invite_already_exists`)

  A pending invite already exists for the email address. The message names the invite.

- `ErrorCodeOrgMemberLimitExceeded` (HTTP status 400, error code `org_member_limit_exceeded`)

  The organization has reached the member limit that Anthropic set for it. Pending invites count toward the limit.

- `ErrorCodeRBACGroupGrantsOwnerAccess` (HTTP status 400, error code `rbac_group_grants_owner_access`)

  A role attached to an RBAC Group in the request grants owner access, so this API does not add members to that group (directly or through an invite), remove its members, or delete it. Make the change in the organization's admin settings in Claude.

- `ErrorCodeRBACGroupOwnerAccessUnconfirmed` (HTTP status 400, error code `rbac_group_owner_access_unconfirmed`)

  The API could not finish checking whether an RBAC Group in the request grants owner access, so it made no change. Retrying the same request will not help. Make the change in the organization's admin settings in Claude.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	organizationInvite, err := client.Organization.Invites.New(context.TODO(), anthropic.OrganizationInviteNewParams{
		Email: "user@example.com",
		Role:  anthropic.OrganizationInviteNewParamsRoleUser,
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", organizationInvite.ID)
}
```

##### Response (200)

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

### List Invites

`client.Organization.Invites.List(ctx, query) (*Page[OrganizationInvite], error)`

**GET** `/v1/organizations/invites`

List the organization's invites.

#### Parameters

- `query OrganizationInviteListParams`

  - `AfterID param.Opt[string] Optional` (query parameter)

    ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately after this object.

  - `BeforeID param.Opt[string] Optional` (query parameter)

    ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately before this object.

  - `Email param.Opt[string] Optional` (query parameter)

    Filter by the email address the Invite was sent to. Matches the same way as the Users list's `email` filter (normalized, case-insensitive).

    format: email

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of items to return per page.

    Defaults to `20`. Ranges from `1` to `1000`.

    minimum: 1, maximum: 1000

  - `Roles []string Optional` (query parameter)

    Filter to items whose `role` equals one of the supplied values. Repeatable; values are OR'ed together.

    Accepted values depend on the organization type: Console and API organizations accept `user`, `developer`, `billing`, `admin`, and `claude_code_user`; Claude Enterprise organizations accept `user`, `owner`, `primary_owner`, `membership_admin`, and `managed`.

  - `Statuses []string Optional` (query parameter)

    Filter by Invite status. Repeatable; values are OR'ed together. Omit to return `pending`, `accepted`, and `expired` Invites alike.

    - `"accepted"`

    - `"expired"`

    - `"pending"`

#### Returns

- `type OrganizationInvite`

  - `Type Invite`

    Object type.

    For Invites, this is always `"invite"`.

    default: invite

  - `ID string`

    ID of the Invite.

  - `AcceptedAt Time`

    RFC 3339 datetime string indicating when the Invite was accepted, or null.

    format: date-time

  - `Email string`

    Email of the User being invited.

  - `ExpiresAt Time`

    RFC 3339 datetime string indicating when the Invite expires.

    format: date-time

  - `InvitedAt Time`

    RFC 3339 datetime string indicating when the Invite was created.

    format: date-time

  - `RBACGroupIDs []string`

    RBAC group IDs recorded on the Invite (Claude Enterprise organizations), to be assigned to the User when the Invite is accepted. `[]` when none.

  - `Role OrganizationRole`

    Organization role of the User.

    - `const OrganizationRoleAdmin OrganizationRole = "admin"`

    - `const OrganizationRoleBilling OrganizationRole = "billing"`

    - `const OrganizationRoleClaudeCodeUser OrganizationRole = "claude_code_user"`

    - `const OrganizationRoleDeveloper OrganizationRole = "developer"`

    - `const OrganizationRoleManaged OrganizationRole = "managed"`

    - `const OrganizationRoleMembershipAdmin OrganizationRole = "membership_admin"`

    - `const OrganizationRoleOwner OrganizationRole = "owner"`

    - `const OrganizationRolePrimaryOwner OrganizationRole = "primary_owner"`

    - `const OrganizationRoleUser OrganizationRole = "user"`

  - `Status OrganizationInviteStatus`

    Status of the Invite.

    - `const OrganizationInviteStatusAccepted OrganizationInviteStatus = "accepted"`

    - `const OrganizationInviteStatusDeleted OrganizationInviteStatus = "deleted"`

    - `const OrganizationInviteStatusExpired OrganizationInviteStatus = "expired"`

    - `const OrganizationInviteStatusPending OrganizationInviteStatus = "pending"`

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Invites.List(context.TODO(), anthropic.OrganizationInviteListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

### Get Invite

`client.Organization.Invites.Get(ctx, inviteID) (*OrganizationInvite, error)`

**GET** `/v1/organizations/invites/{invite_id}`

Retrieve an invite by ID.

#### Parameters

- `inviteID string` (path parameter)

  ID of the Invite.

#### Returns

- `type OrganizationInvite`

  - `Type Invite`

    Object type.

    For Invites, this is always `"invite"`.

    default: invite

  - `ID string`

    ID of the Invite.

  - `AcceptedAt Time`

    RFC 3339 datetime string indicating when the Invite was accepted, or null.

    format: date-time

  - `Email string`

    Email of the User being invited.

  - `ExpiresAt Time`

    RFC 3339 datetime string indicating when the Invite expires.

    format: date-time

  - `InvitedAt Time`

    RFC 3339 datetime string indicating when the Invite was created.

    format: date-time

  - `RBACGroupIDs []string`

    RBAC group IDs recorded on the Invite (Claude Enterprise organizations), to be assigned to the User when the Invite is accepted. `[]` when none.

  - `Role OrganizationRole`

    Organization role of the User.

    - `const OrganizationRoleAdmin OrganizationRole = "admin"`

    - `const OrganizationRoleBilling OrganizationRole = "billing"`

    - `const OrganizationRoleClaudeCodeUser OrganizationRole = "claude_code_user"`

    - `const OrganizationRoleDeveloper OrganizationRole = "developer"`

    - `const OrganizationRoleManaged OrganizationRole = "managed"`

    - `const OrganizationRoleMembershipAdmin OrganizationRole = "membership_admin"`

    - `const OrganizationRoleOwner OrganizationRole = "owner"`

    - `const OrganizationRolePrimaryOwner OrganizationRole = "primary_owner"`

    - `const OrganizationRoleUser OrganizationRole = "user"`

  - `Status OrganizationInviteStatus`

    Status of the Invite.

    - `const OrganizationInviteStatusAccepted OrganizationInviteStatus = "accepted"`

    - `const OrganizationInviteStatusDeleted OrganizationInviteStatus = "deleted"`

    - `const OrganizationInviteStatusExpired OrganizationInviteStatus = "expired"`

    - `const OrganizationInviteStatusPending OrganizationInviteStatus = "pending"`

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	organizationInvite, err := client.Organization.Invites.Get(context.TODO(), "invite_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", organizationInvite.ID)
}
```

##### Response (200)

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

### Delete Invite

`client.Organization.Invites.Delete(ctx, inviteID) (*OrganizationInviteDeleteResponse, error)`

**DELETE** `/v1/organizations/invites/{invite_id}`

Delete a pending invite.

#### Parameters

- `inviteID string` (path parameter)

  ID of the Invite.

#### Returns

- `type OrganizationInviteDeleteResponse`

  - `Type InviteDeleted`

    Deleted object type.

    For Invites, this is always `"invite_deleted"`.

    default: invite_deleted

  - `InviteID string`

    ID of the Invite.

  - `ID string`

    **Deprecated**: Use `invite_id` instead; `id` always has the same value.

    ID of the Invite.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	invite, err := client.Organization.Invites.Delete(context.TODO(), "invite_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", invite.ID)
}
```

##### Response (200)

```json
{
  "id": "invite_015gWxCN9Hfg2QhZwTK7Mdeu",
  "invite_id": "invite_015gWxCN9Hfg2QhZwTK7Mdeu",
  "type": "invite_deleted"
}
```

## Organization › Service Accounts

### Create Service Account

`client.Organization.ServiceAccounts.New(ctx, body) (*ServiceAccount, error)`

**POST** `/v1/organizations/service_accounts`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

Create a service account.

A service account is a named workload identity that federation rules
target. `organization_role` is `developer` (default) or `admin`. A token
with `org:admin` scope can do only what the service account's roles allow.
To create an `admin`-role service account, you may need an interactive
credential (a user OAuth token or a Console session). See [Permissions and
constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go#permissions-and-constraints).

#### Parameters

- `body OrganizationServiceAccountNewParams`

  - `Name string`

    Slug identifier (lowercase, digits, hyphens). Unique within the organization; a duplicate name returns 409.

    minLength: 1, maxLength: 255

  - `Description param.Opt[string] Optional`

    Optional free-text description.

    maxLength: 2000

  - `OrganizationRole OrganizationServiceAccountNewParamsOrganizationRole Optional`

    Org-level role. Defaults to `developer`.

    - `const OrganizationServiceAccountNewParamsOrganizationRoleAdmin OrganizationServiceAccountNewParamsOrganizationRole = "admin"`

    - `const OrganizationServiceAccountNewParamsOrganizationRoleDeveloper OrganizationServiceAccountNewParamsOrganizationRole = "developer"`

#### Returns

- `type ServiceAccount`

  Named non-human identity within the caller's organization.

  A service account is a pure identity: name + org. Authorization lives on
  whatever references it (federation rules).

  - `Type ServiceAccount`

    default: service_account

  - `ID string`

    Tagged ID of the service account.

  - `ArchivedAt Time`

    If set, this service account is archived.

    format: date-time

  - `ArchivedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that archived this service account.

  - `CreatedAt Time`

    When this service account was created.

    format: date-time

  - `CreatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that created this service account.

  - `Description string`

    Optional free-text description.

  - `Name string`

    Admin-chosen slug identifier.

  - `OrganizationRole ServiceAccountOrganizationRole`

    Org-level role. A token with `org:admin` scope can do only what the service account's roles allow. Rules granting `org:admin` are managed in the Console.

    - `const ServiceAccountOrganizationRoleAdmin ServiceAccountOrganizationRole = "admin"`

    - `const ServiceAccountOrganizationRoleDeveloper ServiceAccountOrganizationRole = "developer"`

  - `UpdatedAt Time`

    When this service account was last updated.

    format: date-time

  - `UpdatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that last updated this service account.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	serviceAccount, err := client.Organization.ServiceAccounts.New(context.TODO(), anthropic.OrganizationServiceAccountNewParams{
		Name: "ci-deploy-bot",
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", serviceAccount.ID)
}
```

##### Response (200)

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

### List Service Accounts

`client.Organization.ServiceAccounts.List(ctx, query) (*PageCursor[ServiceAccount], error)`

**GET** `/v1/organizations/service_accounts`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

List service accounts in the caller's organization.

Results are ordered by creation time, newest first. Use `limit` and the
`next_page` cursor to paginate; set `include_archived=true` to include
archived service accounts.

#### Parameters

- `query OrganizationServiceAccountListParams`

  - `IncludeArchived param.Opt[bool] Optional` (query parameter)

    Include archived resources. Defaults to false.

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of results per page.

    minimum: 1, maximum: 100

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page`.

#### Returns

- `type ServiceAccount`

  Named non-human identity within the caller's organization.

  A service account is a pure identity: name + org. Authorization lives on
  whatever references it (federation rules).

  - `Type ServiceAccount`

    default: service_account

  - `ID string`

    Tagged ID of the service account.

  - `ArchivedAt Time`

    If set, this service account is archived.

    format: date-time

  - `ArchivedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that archived this service account.

  - `CreatedAt Time`

    When this service account was created.

    format: date-time

  - `CreatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that created this service account.

  - `Description string`

    Optional free-text description.

  - `Name string`

    Admin-chosen slug identifier.

  - `OrganizationRole ServiceAccountOrganizationRole`

    Org-level role. A token with `org:admin` scope can do only what the service account's roles allow. Rules granting `org:admin` are managed in the Console.

    - `const ServiceAccountOrganizationRoleAdmin ServiceAccountOrganizationRole = "admin"`

    - `const ServiceAccountOrganizationRoleDeveloper ServiceAccountOrganizationRole = "developer"`

  - `UpdatedAt Time`

    When this service account was last updated.

    format: date-time

  - `UpdatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that last updated this service account.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.ServiceAccounts.List(context.TODO(), anthropic.OrganizationServiceAccountListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

### Get Service Account

`client.Organization.ServiceAccounts.Get(ctx, serviceAccountID) (*ServiceAccount, error)`

**GET** `/v1/organizations/service_accounts/{service_account_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

Retrieve a service account by its ID (`svac_...`).

#### Parameters

- `serviceAccountID string` (path parameter)

  ID of the service account.

#### Returns

- `type ServiceAccount`

  Named non-human identity within the caller's organization.

  A service account is a pure identity: name + org. Authorization lives on
  whatever references it (federation rules).

  - `Type ServiceAccount`

    default: service_account

  - `ID string`

    Tagged ID of the service account.

  - `ArchivedAt Time`

    If set, this service account is archived.

    format: date-time

  - `ArchivedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that archived this service account.

  - `CreatedAt Time`

    When this service account was created.

    format: date-time

  - `CreatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that created this service account.

  - `Description string`

    Optional free-text description.

  - `Name string`

    Admin-chosen slug identifier.

  - `OrganizationRole ServiceAccountOrganizationRole`

    Org-level role. A token with `org:admin` scope can do only what the service account's roles allow. Rules granting `org:admin` are managed in the Console.

    - `const ServiceAccountOrganizationRoleAdmin ServiceAccountOrganizationRole = "admin"`

    - `const ServiceAccountOrganizationRoleDeveloper ServiceAccountOrganizationRole = "developer"`

  - `UpdatedAt Time`

    When this service account was last updated.

    format: date-time

  - `UpdatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that last updated this service account.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	serviceAccount, err := client.Organization.ServiceAccounts.Get(context.TODO(), "service_account_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", serviceAccount.ID)
}
```

##### Response (200)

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

### Update Service Account

`client.Organization.ServiceAccounts.Update(ctx, serviceAccountID, body) (*ServiceAccount, error)`

**POST** `/v1/organizations/service_accounts/{service_account_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

Update a service account.

Only `description` and `organization_role` are mutable; `name` cannot be
changed. Archived service accounts cannot be updated; this returns 400.
To set `organization_role` to `admin` (even when unchanged), you may need an
interactive credential (a user OAuth token or a Console session). See
[Permissions and
constraints](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go#permissions-and-constraints).

#### Parameters

- `serviceAccountID string` (path parameter)

  ID of the service account to update.

- `body OrganizationServiceAccountUpdateParams`

  - `Description param.Opt[string] Optional`

    Replaces the description. Omit to leave unchanged; send `null` to clear (the field is stored as an empty string).

    maxLength: 2000

  - `OrganizationRole OrganizationServiceAccountUpdateParamsOrganizationRole Optional`

    Replaces the org-level role. Omit or send `null` to leave unchanged.

    - `const OrganizationServiceAccountUpdateParamsOrganizationRoleAdmin OrganizationServiceAccountUpdateParamsOrganizationRole = "admin"`

    - `const OrganizationServiceAccountUpdateParamsOrganizationRoleDeveloper OrganizationServiceAccountUpdateParamsOrganizationRole = "developer"`

#### Returns

- `type ServiceAccount`

  Named non-human identity within the caller's organization.

  A service account is a pure identity: name + org. Authorization lives on
  whatever references it (federation rules).

  - `Type ServiceAccount`

    default: service_account

  - `ID string`

    Tagged ID of the service account.

  - `ArchivedAt Time`

    If set, this service account is archived.

    format: date-time

  - `ArchivedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that archived this service account.

  - `CreatedAt Time`

    When this service account was created.

    format: date-time

  - `CreatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that created this service account.

  - `Description string`

    Optional free-text description.

  - `Name string`

    Admin-chosen slug identifier.

  - `OrganizationRole ServiceAccountOrganizationRole`

    Org-level role. A token with `org:admin` scope can do only what the service account's roles allow. Rules granting `org:admin` are managed in the Console.

    - `const ServiceAccountOrganizationRoleAdmin ServiceAccountOrganizationRole = "admin"`

    - `const ServiceAccountOrganizationRoleDeveloper ServiceAccountOrganizationRole = "developer"`

  - `UpdatedAt Time`

    When this service account was last updated.

    format: date-time

  - `UpdatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that last updated this service account.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	serviceAccount, err := client.Organization.ServiceAccounts.Update(
		context.TODO(),
		"service_account_id",
		anthropic.OrganizationServiceAccountUpdateParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", serviceAccount.ID)
}
```

##### Response (200)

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

### Archive Service Account

`client.Organization.ServiceAccounts.Archive(ctx, serviceAccountID) (*ServiceAccount, error)`

**POST** `/v1/organizations/service_accounts/{service_account_id}/archive`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

Archive a service account.

Idempotent; re-archiving returns the service account with its original
`archived_at`. Rejected with 400 if any live (non-archived) federation
rule still targets this service account, same as issuer archival; archive
those rules first or change their target to another service account.

#### Parameters

- `serviceAccountID string` (path parameter)

  ID of the service account to archive.

#### Returns

- `type ServiceAccount`

  Named non-human identity within the caller's organization.

  A service account is a pure identity: name + org. Authorization lives on
  whatever references it (federation rules).

  - `Type ServiceAccount`

    default: service_account

  - `ID string`

    Tagged ID of the service account.

  - `ArchivedAt Time`

    If set, this service account is archived.

    format: date-time

  - `ArchivedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that archived this service account.

  - `CreatedAt Time`

    When this service account was created.

    format: date-time

  - `CreatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that created this service account.

  - `Description string`

    Optional free-text description.

  - `Name string`

    Admin-chosen slug identifier.

  - `OrganizationRole ServiceAccountOrganizationRole`

    Org-level role. A token with `org:admin` scope can do only what the service account's roles allow. Rules granting `org:admin` are managed in the Console.

    - `const ServiceAccountOrganizationRoleAdmin ServiceAccountOrganizationRole = "admin"`

    - `const ServiceAccountOrganizationRoleDeveloper ServiceAccountOrganizationRole = "developer"`

  - `UpdatedAt Time`

    When this service account was last updated.

    format: date-time

  - `UpdatedByActorID string`

    Tagged ID (`user_`/`svac_`) of the actor that last updated this service account.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeAPIKeyRequesterUnconfirmed` (HTTP status 403, error code `api_key_requester_unconfirmed`)

  The API could not confirm that this request came from your organization, so it refused a change to an API key. If you were updating an API key, the key did not change. If you were archiving a service account, it is archived, but some of its API keys are not. If you were removing a user, they are still a member, but they may be signed out and some of their API keys may be turned off. It is safe to send the same request again. If the error continues, contact Anthropic support and give them the `request_id` from this response.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	serviceAccount, err := client.Organization.ServiceAccounts.Archive(context.TODO(), "service_account_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", serviceAccount.ID)
}
```

##### Response (200)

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

## Organization › Service Accounts › Workspaces

### Add Workspace To Service Account

`client.Organization.ServiceAccounts.Workspaces.Add(ctx, serviceAccountID, body) (*ServiceAccountWorkspaceMember, error)`

**POST** `/v1/organizations/service_accounts/{service_account_id}/workspaces`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

Add a service account to a workspace with the given `workspace_role`.

Mirror of `POST /workspaces/{workspace_id}/service_accounts`, addressed
from the service-account side; both create the same membership. If the
service account is already an explicit member of the workspace, its
`workspace_role` is replaced with the value supplied here. Archived
workspaces return 400. Archived service accounts cannot be added and are
rejected.

#### Parameters

- `serviceAccountID string` (path parameter)

  ID of the service account.

- `body OrganizationServiceAccountWorkspaceAddParams`

  - `WorkspaceID string`

    Tagged workspace ID to add the service account to.

  - `WorkspaceRole NoBillingWorkspaceRole`

    Role to assign to the service account in this workspace.

#### Returns

- `type ServiceAccountWorkspaceMember`

  - `Type ServiceAccountWorkspaceMember`

    default: service_account_workspace_member

  - `CreatedByActorID string`

    Tagged ID (`user_...`/`svac_...`) of the actor who created this membership.

  - `Implicit bool`

    True when this is the implicit default-workspace membership every service account has when no explicit membership exists. Implicit memberships have role `workspace_user` and cannot be removed.

  - `ServiceAccountID string`

    Tagged service account ID (`svac_...`).

  - `WorkspaceID string`

    Tagged workspace ID (`wrkspc_...`).

  - `WorkspaceRole WorkspaceRole`

    Role of the service account in this workspace. Service accounts cannot hold the `workspace_billing` role.

    - `const WorkspaceRoleWorkspaceAdmin WorkspaceRole = "workspace_admin"`

    - `const WorkspaceRoleWorkspaceBilling WorkspaceRole = "workspace_billing"`

    - `const WorkspaceRoleWorkspaceDeveloper WorkspaceRole = "workspace_developer"`

    - `const WorkspaceRoleWorkspaceRestrictedDeveloper WorkspaceRole = "workspace_restricted_developer"`

    - `const WorkspaceRoleWorkspaceUser WorkspaceRole = "workspace_user"`

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	serviceAccountWorkspaceMember, err := client.Organization.ServiceAccounts.Workspaces.Add(
		context.TODO(),
		"service_account_id",
		anthropic.OrganizationServiceAccountWorkspaceAddParams{
			WorkspaceID:   "workspace_id",
			WorkspaceRole: anthropic.NoBillingWorkspaceRoleWorkspaceAdmin,
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", serviceAccountWorkspaceMember.CreatedByActorID)
}
```

##### Response (200)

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

### List Workspaces For Service Account

`client.Organization.ServiceAccounts.Workspaces.List(ctx, serviceAccountID, query) (*PageCursor[ServiceAccountWorkspaceMember], error)`

**GET** `/v1/organizations/service_accounts/{service_account_id}/workspaces`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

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

#### Parameters

- `serviceAccountID string` (path parameter)

  ID of the service account.

- `query OrganizationServiceAccountWorkspaceListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of results per page.

    minimum: 1, maximum: 100

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page`.

#### Returns

- `type ServiceAccountWorkspaceMember`

  - `Type ServiceAccountWorkspaceMember`

    default: service_account_workspace_member

  - `CreatedByActorID string`

    Tagged ID (`user_...`/`svac_...`) of the actor who created this membership.

  - `Implicit bool`

    True when this is the implicit default-workspace membership every service account has when no explicit membership exists. Implicit memberships have role `workspace_user` and cannot be removed.

  - `ServiceAccountID string`

    Tagged service account ID (`svac_...`).

  - `WorkspaceID string`

    Tagged workspace ID (`wrkspc_...`).

  - `WorkspaceRole WorkspaceRole`

    Role of the service account in this workspace. Service accounts cannot hold the `workspace_billing` role.

    - `const WorkspaceRoleWorkspaceAdmin WorkspaceRole = "workspace_admin"`

    - `const WorkspaceRoleWorkspaceBilling WorkspaceRole = "workspace_billing"`

    - `const WorkspaceRoleWorkspaceDeveloper WorkspaceRole = "workspace_developer"`

    - `const WorkspaceRoleWorkspaceRestrictedDeveloper WorkspaceRole = "workspace_restricted_developer"`

    - `const WorkspaceRoleWorkspaceUser WorkspaceRole = "workspace_user"`

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.ServiceAccounts.Workspaces.List(
		context.TODO(),
		"service_account_id",
		anthropic.OrganizationServiceAccountWorkspaceListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

### Remove Workspace From Service Account

`client.Organization.ServiceAccounts.Workspaces.Remove(ctx, workspaceID, body) (*OrganizationServiceAccountWorkspaceRemoveResponse, error)`

**DELETE** `/v1/organizations/service_accounts/{service_account_id}/workspaces/{workspace_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

Remove a service account from a workspace.

Mirror of `DELETE /workspaces/{workspace_id}/service_accounts/{service_account_id}`,
addressed from the service-account side. Removal is idempotent (returns
200 even if the membership was already removed). A DELETE against the
implicit default-workspace membership returns 200 but is a no-op and the
membership persists; deleting an explicit default-workspace row reverts
to the implicit `workspace_user` membership. Archived workspaces return
400.

#### Parameters

- `workspaceID string` (path parameter)

  ID of the workspace.

- `body OrganizationServiceAccountWorkspaceRemoveParams`

  - `ServiceAccountID string` (path parameter)

    ID of the service account.

#### Returns

- `type OrganizationServiceAccountWorkspaceRemoveResponse`

  - `Type ServiceAccountWorkspaceMemberDeleted`

    default: service_account_workspace_member_deleted

  - `ServiceAccountID string`

    Tagged service account ID (`svac_...`) named in the delete request. Removal is idempotent; see the endpoint description for the implicit-membership no-op.

  - `WorkspaceID string`

    Tagged workspace ID (`wrkspc_...`) named in the delete request.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	workspace, err := client.Organization.ServiceAccounts.Workspaces.Remove(
		context.TODO(),
		"workspace_id",
		anthropic.OrganizationServiceAccountWorkspaceRemoveParams{
			ServiceAccountID: "service_account_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", workspace.ServiceAccountID)
}
```

##### Response (200)

```json
{
  "service_account_id": "service_account_id",
  "type": "service_account_workspace_member_deleted",
  "workspace_id": "workspace_id"
}
```

## Organization › Users

### List Users

`client.Organization.Users.List(ctx, query) (*Page[OrganizationUser], error)`

**GET** `/v1/organizations/users`

List the organization's members.

#### Parameters

- `query OrganizationUserListParams`

  - `AfterID param.Opt[string] Optional` (query parameter)

    ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately after this object.

  - `BeforeID param.Opt[string] Optional` (query parameter)

    ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately before this object.

  - `Email param.Opt[string] Optional` (query parameter)

    Filter by user email.

    format: email

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of items to return per page.

    Defaults to `20`. Ranges from `1` to `1000`.

    minimum: 1, maximum: 1000

  - `Roles []string Optional` (query parameter)

    Filter to items whose `role` equals one of the supplied values. Repeatable; values are OR'ed together.

    Accepted values depend on the organization type: Console and API organizations accept `user`, `developer`, `billing`, `admin`, and `claude_code_user`; Claude Enterprise organizations accept `user`, `owner`, `primary_owner`, `membership_admin`, and `managed`.

#### Returns

- `type OrganizationUser`

  - `Type User`

    Object type.

    For Users, this is always `"user"`.

    default: user

  - `ID string`

    ID of the User.

  - `AddedAt Time`

    RFC 3339 datetime string indicating when the User joined the Organization.

    format: date-time

  - `Email string`

    Email of the User.

  - `Name string`

    Name of the User.

  - `Role OrganizationRole`

    Organization role of the User.

    - `const OrganizationRoleAdmin OrganizationRole = "admin"`

    - `const OrganizationRoleBilling OrganizationRole = "billing"`

    - `const OrganizationRoleClaudeCodeUser OrganizationRole = "claude_code_user"`

    - `const OrganizationRoleDeveloper OrganizationRole = "developer"`

    - `const OrganizationRoleManaged OrganizationRole = "managed"`

    - `const OrganizationRoleMembershipAdmin OrganizationRole = "membership_admin"`

    - `const OrganizationRoleOwner OrganizationRole = "owner"`

    - `const OrganizationRolePrimaryOwner OrganizationRole = "primary_owner"`

    - `const OrganizationRoleUser OrganizationRole = "user"`

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Users.List(context.TODO(), anthropic.OrganizationUserListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

### Get User

`client.Organization.Users.Get(ctx, userID) (*OrganizationUser, error)`

**GET** `/v1/organizations/users/{user_id}`

Retrieve a member of the organization by user ID.

#### Parameters

- `userID string` (path parameter)

  ID of the User.

#### Returns

- `type OrganizationUser`

  - `Type User`

    Object type.

    For Users, this is always `"user"`.

    default: user

  - `ID string`

    ID of the User.

  - `AddedAt Time`

    RFC 3339 datetime string indicating when the User joined the Organization.

    format: date-time

  - `Email string`

    Email of the User.

  - `Name string`

    Name of the User.

  - `Role OrganizationRole`

    Organization role of the User.

    - `const OrganizationRoleAdmin OrganizationRole = "admin"`

    - `const OrganizationRoleBilling OrganizationRole = "billing"`

    - `const OrganizationRoleClaudeCodeUser OrganizationRole = "claude_code_user"`

    - `const OrganizationRoleDeveloper OrganizationRole = "developer"`

    - `const OrganizationRoleManaged OrganizationRole = "managed"`

    - `const OrganizationRoleMembershipAdmin OrganizationRole = "membership_admin"`

    - `const OrganizationRoleOwner OrganizationRole = "owner"`

    - `const OrganizationRolePrimaryOwner OrganizationRole = "primary_owner"`

    - `const OrganizationRoleUser OrganizationRole = "user"`

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	organizationUser, err := client.Organization.Users.Get(context.TODO(), "user_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", organizationUser.ID)
}
```

##### Response (200)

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

### Update User

`client.Organization.Users.Update(ctx, userID, body) (*OrganizationUser, error)`

**POST** `/v1/organizations/users/{user_id}`

Update a member's organization role.

#### Parameters

- `userID string` (path parameter)

  ID of the User.

- `body OrganizationUserUpdateParams`

  - `Role OrganizationUserUpdateParamsRole`

    New role for the User.

    The accepted values depend on the organization type. Console and API organizations accept `user`, `developer`, `billing`, and `claude_code_user`; `admin` cannot be assigned through the API. Claude Enterprise organizations accept `user` and `managed`; changing a User's role to `managed` requires the `write:rbac_groups` scope in addition to `write:members`.

    - `const OrganizationUserUpdateParamsRoleBilling OrganizationUserUpdateParamsRole = "billing"`

    - `const OrganizationUserUpdateParamsRoleClaudeCodeUser OrganizationUserUpdateParamsRole = "claude_code_user"`

    - `const OrganizationUserUpdateParamsRoleDeveloper OrganizationUserUpdateParamsRole = "developer"`

    - `const OrganizationUserUpdateParamsRoleManaged OrganizationUserUpdateParamsRole = "managed"`

    - `const OrganizationUserUpdateParamsRoleUser OrganizationUserUpdateParamsRole = "user"`

#### Returns

- `type OrganizationUser`

  - `Type User`

    Object type.

    For Users, this is always `"user"`.

    default: user

  - `ID string`

    ID of the User.

  - `AddedAt Time`

    RFC 3339 datetime string indicating when the User joined the Organization.

    format: date-time

  - `Email string`

    Email of the User.

  - `Name string`

    Name of the User.

  - `Role OrganizationRole`

    Organization role of the User.

    - `const OrganizationRoleAdmin OrganizationRole = "admin"`

    - `const OrganizationRoleBilling OrganizationRole = "billing"`

    - `const OrganizationRoleClaudeCodeUser OrganizationRole = "claude_code_user"`

    - `const OrganizationRoleDeveloper OrganizationRole = "developer"`

    - `const OrganizationRoleManaged OrganizationRole = "managed"`

    - `const OrganizationRoleMembershipAdmin OrganizationRole = "membership_admin"`

    - `const OrganizationRoleOwner OrganizationRole = "owner"`

    - `const OrganizationRolePrimaryOwner OrganizationRole = "primary_owner"`

    - `const OrganizationRoleUser OrganizationRole = "user"`

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	organizationUser, err := client.Organization.Users.Update(
		context.TODO(),
		"user_id",
		anthropic.OrganizationUserUpdateParams{
			Role: anthropic.OrganizationUserUpdateParamsRoleUser,
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", organizationUser.ID)
}
```

##### Response (200)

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

### Remove User

`client.Organization.Users.Remove(ctx, userID) (*OrganizationUserRemoveResponse, error)`

**DELETE** `/v1/organizations/users/{user_id}`

Remove a member from the organization.

#### Parameters

- `userID string` (path parameter)

  ID of the User.

#### Returns

- `type OrganizationUserRemoveResponse`

  - `Type UserDeleted`

    Deleted object type.

    For Users, this is always `"user_deleted"`.

    default: user_deleted

  - `UserID string`

    ID of the User.

  - `ID string`

    **Deprecated**: Use `user_id` instead; `id` always has the same value.

    ID of the User.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeCannotRemoveLastMember` (HTTP status 400, error code `cannot_remove_last_member`)

  The user is the organization's only member. Add another member before removing this one.

- `ErrorCodeAPIKeyRequesterUnconfirmed` (HTTP status 403, error code `api_key_requester_unconfirmed`)

  The API could not confirm that this request came from your organization, so it refused a change to an API key. If you were updating an API key, the key did not change. If you were archiving a service account, it is archived, but some of its API keys are not. If you were removing a user, they are still a member, but they may be signed out and some of their API keys may be turned off. It is safe to send the same request again. If the error continues, contact Anthropic support and give them the `request_id` from this response.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `ErrorCodeConcurrentMembershipChange` (HTTP status 409, error code `concurrent_membership_change`)

  Another change to the organization's members is in progress. Retry the request once it completes.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	user, err := client.Organization.Users.Remove(context.TODO(), "user_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", user.ID)
}
```

##### Response (200)

```json
{
  "id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
  "type": "user_deleted",
  "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
}
```

## Organization › Workspaces

### List Workspaces

`client.Organization.Workspaces.List(ctx, query) (*Page[Workspace], error)`

**GET** `/v1/organizations/workspaces`

List Workspaces

#### Parameters

- `query OrganizationWorkspaceListParams`

  - `AfterID param.Opt[string] Optional` (query parameter)

    ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately after this object.

  - `BeforeID param.Opt[string] Optional` (query parameter)

    ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately before this object.

  - `IDs []string Optional` (query parameter)

    Only the Workspaces with these IDs, at most 100. `include_archived` and `include_default` still apply, and IDs of Workspaces the caller can't list are left out.

  - `IncludeArchived param.Opt[bool] Optional` (query parameter)

    Whether to include Workspaces that have been archived in the response

  - `IncludeDefault param.Opt[bool] Optional` (query parameter)

    Whether to include the organization's default Workspace in the response

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of items to return per page.

    Defaults to `20`. Ranges from `1` to `1000`.

    minimum: 1, maximum: 1000

  - `UserProfileIDs []string Optional` (query parameter)

    Only the Workspaces with one of these user profiles (`uprof_...`) attached. At most 10 IDs. `before_id` isn't accepted with this filter; page forward with `after_id`.

    maxItems: 10

#### Returns

- `type Workspace`

  - `Type Workspace`

    Object type.

    For Workspaces, this is always `"workspace"`.

    default: workspace

  - `ID string`

    ID of the Workspace.

  - `ArchivedAt Time`

    RFC 3339 datetime string indicating when the Workspace was archived, or `null` if the Workspace is not archived.

    format: date-time

  - `CompartmentID string`

    Identifier for this Workspace's encryption compartment. When you configure an
    AWS KMS customer-managed encryption key (CMEK) that isn't bound to a user
    profile, reference this value in your KMS key-policy condition so the key is
    scoped to this compartment. On GCP and Azure, Anthropic enforces the compartment
    binding automatically; you do not need to reference this value in your key
    configuration. See the CMEK integration guide for the required key
    configuration; unless your organization is on Claude Platform on AWS, it
    includes a separate value used during key validation. On Claude Platform on AWS
    there is no separate validation value: your organization's own key is validated
    against this Workspace's own value when it is attached, so if its key policy
    uses the compartment condition, add this value to it before attaching the key.

  - `CreatedAt Time`

    RFC 3339 datetime string indicating when the Workspace was created.

    format: date-time

  - `DataResidency DataResidency`

    Data residency configuration.

    - `AllowedInferenceGeos DataResidencyAllowedInferenceGeosUnion`

      Permitted inference geo values. 'unrestricted' means all geos are allowed.

      - `[]AllowedInferenceGeo`

        - `const AllowedInferenceGeoGlobal AllowedInferenceGeo = "global"`

        - `const AllowedInferenceGeoUs AllowedInferenceGeo = "us"`

      - `Unrestricted`

    - `DefaultInferenceGeo DataResidencyDefaultInferenceGeo`

      Default inference geo applied when requests omit the parameter.

      - `const DataResidencyDefaultInferenceGeoGlobal DataResidencyDefaultInferenceGeo = "global"`

      - `const DataResidencyDefaultInferenceGeoUs DataResidencyDefaultInferenceGeo = "us"`

    - `WorkspaceGeo DataResidencyWorkspaceGeo`

      Geographic region for workspace data storage. Immutable after creation.

  - `DisplayColor string`

    Hex color code representing the Workspace in the Anthropic Console.

  - `ExternalKeyID string`

    ID of the customer-managed encryption key (CMEK) configuration to use for this
    Workspace. Setting this field requires CMEK to be enabled for your
    organization. When set, data stored for this Workspace is encrypted with the
    referenced key. Create key configurations with the External Keys API. On
    Claude Platform on AWS the value for an AWS KMS key is the key's ARN, and your
    organization's own key must be a single-Region key in the same Region as the
    Workspace. If that key is outside the Workspace's AWS account, it can be attached
    only by updating an active Workspace. On that platform the key is validated
    against this Workspace when it is attached, so a key-policy problem is reported
    as an error on this request. This field is write-once: once a key is attached to
    a Workspace it cannot be detached or replaced. To rotate key material, rotate
    the underlying key on your cloud KMS; the `external_key_id` stays the same.

  - `Name string`

    Name of the Workspace.

  - `Tags map[string]string`

    User-defined tags as string key-value pairs. Keys may not begin with `anthropic`.

  - `UserProfileID string`

    ID of the user profile attached to the Workspace, or null if it has none. Every inference request through a Workspace that has a user profile must name that profile.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Workspaces.List(context.TODO(), anthropic.OrganizationWorkspaceListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	page, err := client.Organization.Workspaces.List(context.TODO(), anthropic.OrganizationWorkspaceListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	page, err := client.Organization.Workspaces.List(context.TODO(), anthropic.OrganizationWorkspaceListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

### Create Workspace

`client.Organization.Workspaces.New(ctx, body) (*Workspace, error)`

**POST** `/v1/organizations/workspaces`

Create Workspace

#### Parameters

- `body OrganizationWorkspaceNewParams`

  - `Name string`

    Name of the Workspace.

    minLength: 1, maxLength: 255

  - `DataResidency DataResidencyCreateConfigParam Optional`

    Data residency configuration for the workspace. If omitted, defaults to `workspace_geo: "us"`, `allowed_inference_geos: "unrestricted"`, and `default_inference_geo: "global"`.

  - `DisplayColor param.Opt[string] Optional`

    Hex color code representing the Workspace in the Anthropic Console.

    maxLength: 7, pattern: ^#[0-9A-Fa-f]{6}$

  - `ExternalKeyID param.Opt[string] Optional`

    ID of the customer-managed encryption key (CMEK) configuration to use for this
    Workspace. Setting this field requires CMEK to be enabled for your
    organization. When set, data stored for this Workspace is encrypted with the
    referenced key. Create key configurations with the External Keys API. On
    Claude Platform on AWS the value for an AWS KMS key is the key's ARN, and your
    organization's own key must be a single-Region key in the same Region as the
    Workspace. If that key is outside the Workspace's AWS account, it can be attached
    only by updating an active Workspace. On that platform the key is validated
    against this Workspace when it is attached, so a key-policy problem is reported
    as an error on this request. This field is write-once: once a key is attached to
    a Workspace it cannot be detached or replaced. To rotate key material, rotate
    the underlying key on your cloud KMS; the `external_key_id` stays the same.

  - `Tags map[string]string Optional`

    User-defined tags as string key-value pairs. Keys may not begin with `anthropic`.

  - `UserProfileID param.Opt[string] Optional`

    ID of a user profile to attach to the Workspace. Every inference request through the Workspace must then name this user profile; the API rejects a request that names none or a different one. The user profile can't be replaced or removed later, and it can't be deleted until every Workspace that has it is archived.

#### Returns

- `type Workspace`

  - `Type Workspace`

    Object type.

    For Workspaces, this is always `"workspace"`.

    default: workspace

  - `ID string`

    ID of the Workspace.

  - `ArchivedAt Time`

    RFC 3339 datetime string indicating when the Workspace was archived, or `null` if the Workspace is not archived.

    format: date-time

  - `CompartmentID string`

    Identifier for this Workspace's encryption compartment. When you configure an
    AWS KMS customer-managed encryption key (CMEK) that isn't bound to a user
    profile, reference this value in your KMS key-policy condition so the key is
    scoped to this compartment. On GCP and Azure, Anthropic enforces the compartment
    binding automatically; you do not need to reference this value in your key
    configuration. See the CMEK integration guide for the required key
    configuration; unless your organization is on Claude Platform on AWS, it
    includes a separate value used during key validation. On Claude Platform on AWS
    there is no separate validation value: your organization's own key is validated
    against this Workspace's own value when it is attached, so if its key policy
    uses the compartment condition, add this value to it before attaching the key.

  - `CreatedAt Time`

    RFC 3339 datetime string indicating when the Workspace was created.

    format: date-time

  - `DataResidency DataResidency`

    Data residency configuration.

    - `AllowedInferenceGeos DataResidencyAllowedInferenceGeosUnion`

      Permitted inference geo values. 'unrestricted' means all geos are allowed.

      - `[]AllowedInferenceGeo`

        - `const AllowedInferenceGeoGlobal AllowedInferenceGeo = "global"`

        - `const AllowedInferenceGeoUs AllowedInferenceGeo = "us"`

      - `Unrestricted`

    - `DefaultInferenceGeo DataResidencyDefaultInferenceGeo`

      Default inference geo applied when requests omit the parameter.

      - `const DataResidencyDefaultInferenceGeoGlobal DataResidencyDefaultInferenceGeo = "global"`

      - `const DataResidencyDefaultInferenceGeoUs DataResidencyDefaultInferenceGeo = "us"`

    - `WorkspaceGeo DataResidencyWorkspaceGeo`

      Geographic region for workspace data storage. Immutable after creation.

  - `DisplayColor string`

    Hex color code representing the Workspace in the Anthropic Console.

  - `ExternalKeyID string`

    ID of the customer-managed encryption key (CMEK) configuration to use for this
    Workspace. Setting this field requires CMEK to be enabled for your
    organization. When set, data stored for this Workspace is encrypted with the
    referenced key. Create key configurations with the External Keys API. On
    Claude Platform on AWS the value for an AWS KMS key is the key's ARN, and your
    organization's own key must be a single-Region key in the same Region as the
    Workspace. If that key is outside the Workspace's AWS account, it can be attached
    only by updating an active Workspace. On that platform the key is validated
    against this Workspace when it is attached, so a key-policy problem is reported
    as an error on this request. This field is write-once: once a key is attached to
    a Workspace it cannot be detached or replaced. To rotate key material, rotate
    the underlying key on your cloud KMS; the `external_key_id` stays the same.

  - `Name string`

    Name of the Workspace.

  - `Tags map[string]string`

    User-defined tags as string key-value pairs. Keys may not begin with `anthropic`.

  - `UserProfileID string`

    ID of the user profile attached to the Workspace, or null if it has none. Every inference request through a Workspace that has a user profile must name that profile.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeAccessTransparencyRequired` (HTTP status 400, error code `access_transparency_required`)

  The request needs Access Transparency, which is off, and can't turn it on. The error's `message` says what to do next.

- `ErrorCodeExternalKeyValidationFailed` (HTTP status 400, error code `external_key_validation_failed`)

  The External Key failed Anthropic's validation, so the request was refused. The message gives the reason, if there is one.

- `ErrorCodeExternalKeyValidationTimedOut` (HTTP status 400, error code `external_key_validation_timed_out`)

  Anthropic's validation of the External Key did not finish in time, so the request was refused. Wait a moment, then send the request again.

- `ErrorCodeKeyProfileMismatch` (HTTP status 400, error code `key_profile_mismatch`)

  After this request, the External Key and the Workspace would not have the same user profile. A key and its Workspace must have the same user profile, or both have none.

- `ErrorCodeUserProfileNotFound` (HTTP status 400, error code `user_profile_not_found`)

  The request depends on a user profile that does not exist in the organization or is no longer active. The request either names this user profile by ID, or names a resource, such as an External Key, that is bound to it.

- `ErrorCodeWorkspacePolicyViolation` (HTTP status 400, error code `workspace_policy_violation`)

  The request breaks the organization's Workspace Policy. The message says which rule it broke; an organization admin can see and change the policy in the Console.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `ErrorCodeExternalKeyChanged` (HTTP status 409, error code `external_key_changed`)

  The external key changed while the request was validating it. Send the request again.

- `ErrorCodeWorkspaceCreatedIncomplete` (HTTP status 503, error code `workspace_created_incomplete`)

  The Workspace was created, but some of what the request asked for did not take effect, or may not have. Don't send the create again. The error's `message` says what to do with the Workspace at `workspace_id`.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	workspace, err := client.Organization.Workspaces.New(context.TODO(), anthropic.OrganizationWorkspaceNewParams{
		Name: "Workspace Name",
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", workspace.ID)
}
```

##### Response (200)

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

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	workspace, err := client.Organization.Workspaces.New(context.TODO(), anthropic.OrganizationWorkspaceNewParams{
		Name: "Workspace Name",
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", workspace.ID)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	workspace, err := client.Organization.Workspaces.New(context.TODO(), anthropic.OrganizationWorkspaceNewParams{
		Name: "Workspace Name",
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", workspace.ID)
}
```

### Get Workspace

`client.Organization.Workspaces.Get(ctx, workspaceID) (*Workspace, error)`

**GET** `/v1/organizations/workspaces/{workspace_id}`

Get Workspace

#### Parameters

- `workspaceID string` (path parameter)

  ID of the Workspace.

#### Returns

- `type Workspace`

  - `Type Workspace`

    Object type.

    For Workspaces, this is always `"workspace"`.

    default: workspace

  - `ID string`

    ID of the Workspace.

  - `ArchivedAt Time`

    RFC 3339 datetime string indicating when the Workspace was archived, or `null` if the Workspace is not archived.

    format: date-time

  - `CompartmentID string`

    Identifier for this Workspace's encryption compartment. When you configure an
    AWS KMS customer-managed encryption key (CMEK) that isn't bound to a user
    profile, reference this value in your KMS key-policy condition so the key is
    scoped to this compartment. On GCP and Azure, Anthropic enforces the compartment
    binding automatically; you do not need to reference this value in your key
    configuration. See the CMEK integration guide for the required key
    configuration; unless your organization is on Claude Platform on AWS, it
    includes a separate value used during key validation. On Claude Platform on AWS
    there is no separate validation value: your organization's own key is validated
    against this Workspace's own value when it is attached, so if its key policy
    uses the compartment condition, add this value to it before attaching the key.

  - `CreatedAt Time`

    RFC 3339 datetime string indicating when the Workspace was created.

    format: date-time

  - `DataResidency DataResidency`

    Data residency configuration.

    - `AllowedInferenceGeos DataResidencyAllowedInferenceGeosUnion`

      Permitted inference geo values. 'unrestricted' means all geos are allowed.

      - `[]AllowedInferenceGeo`

        - `const AllowedInferenceGeoGlobal AllowedInferenceGeo = "global"`

        - `const AllowedInferenceGeoUs AllowedInferenceGeo = "us"`

      - `Unrestricted`

    - `DefaultInferenceGeo DataResidencyDefaultInferenceGeo`

      Default inference geo applied when requests omit the parameter.

      - `const DataResidencyDefaultInferenceGeoGlobal DataResidencyDefaultInferenceGeo = "global"`

      - `const DataResidencyDefaultInferenceGeoUs DataResidencyDefaultInferenceGeo = "us"`

    - `WorkspaceGeo DataResidencyWorkspaceGeo`

      Geographic region for workspace data storage. Immutable after creation.

  - `DisplayColor string`

    Hex color code representing the Workspace in the Anthropic Console.

  - `ExternalKeyID string`

    ID of the customer-managed encryption key (CMEK) configuration to use for this
    Workspace. Setting this field requires CMEK to be enabled for your
    organization. When set, data stored for this Workspace is encrypted with the
    referenced key. Create key configurations with the External Keys API. On
    Claude Platform on AWS the value for an AWS KMS key is the key's ARN, and your
    organization's own key must be a single-Region key in the same Region as the
    Workspace. If that key is outside the Workspace's AWS account, it can be attached
    only by updating an active Workspace. On that platform the key is validated
    against this Workspace when it is attached, so a key-policy problem is reported
    as an error on this request. This field is write-once: once a key is attached to
    a Workspace it cannot be detached or replaced. To rotate key material, rotate
    the underlying key on your cloud KMS; the `external_key_id` stays the same.

  - `Name string`

    Name of the Workspace.

  - `Tags map[string]string`

    User-defined tags as string key-value pairs. Keys may not begin with `anthropic`.

  - `UserProfileID string`

    ID of the user profile attached to the Workspace, or null if it has none. Every inference request through a Workspace that has a user profile must name that profile.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	workspace, err := client.Organization.Workspaces.Get(context.TODO(), "workspace_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", workspace.ID)
}
```

##### Response (200)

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

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	workspace, err := client.Organization.Workspaces.Get(context.TODO(), "workspace_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", workspace.ID)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	workspace, err := client.Organization.Workspaces.Get(context.TODO(), "workspace_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", workspace.ID)
}
```

### Update Workspace

`client.Organization.Workspaces.Update(ctx, workspaceID, body) (*Workspace, error)`

**POST** `/v1/organizations/workspaces/{workspace_id}`

Update Workspace

#### Parameters

- `workspaceID string` (path parameter)

- `body OrganizationWorkspaceUpdateParams`

  - `DataResidency DataResidencyUpdateConfigParam Optional`

    Data residency configuration for the workspace.

  - `DisplayColor param.Opt[string] Optional`

    Hex color code representing the Workspace in the Anthropic Console.

    maxLength: 7, pattern: ^#[0-9A-Fa-f]{6}$

  - `ExternalKeyID param.Opt[string] Optional`

    ID of the customer-managed encryption key (CMEK) configuration to use for this
    Workspace. Setting this field requires CMEK to be enabled for your
    organization. When set, data stored for this Workspace is encrypted with the
    referenced key. Create key configurations with the External Keys API. On
    Claude Platform on AWS the value for an AWS KMS key is the key's ARN, and your
    organization's own key must be a single-Region key in the same Region as the
    Workspace. If that key is outside the Workspace's AWS account, it can be attached
    only by updating an active Workspace. On that platform the key is validated
    against this Workspace when it is attached, so a key-policy problem is reported
    as an error on this request. This field is write-once: once a key is attached to
    a Workspace it cannot be detached or replaced. To rotate key material, rotate
    the underlying key on your cloud KMS; the `external_key_id` stays the same.

  - `Name param.Opt[string] Optional`

    Name of the Workspace.

    minLength: 1, maxLength: 255

  - `Tags map[string]string Optional`

    User-defined tags as string key-value pairs. Keys may not begin with `anthropic`.

  - `UserProfileID param.Opt[string] Optional`

    ID of a user profile to attach to the Workspace. Every inference request through the Workspace must then name this user profile; the API rejects a request that names none or a different one. Once set, it can't be replaced or removed (sending the same ID again changes nothing), and the user profile can't be deleted until every Workspace that has it is archived. It can't be set on a Workspace whose External Key isn't bound to this user profile. The default Workspace can't have a user profile.

#### Returns

- `type Workspace`

  - `Type Workspace`

    Object type.

    For Workspaces, this is always `"workspace"`.

    default: workspace

  - `ID string`

    ID of the Workspace.

  - `ArchivedAt Time`

    RFC 3339 datetime string indicating when the Workspace was archived, or `null` if the Workspace is not archived.

    format: date-time

  - `CompartmentID string`

    Identifier for this Workspace's encryption compartment. When you configure an
    AWS KMS customer-managed encryption key (CMEK) that isn't bound to a user
    profile, reference this value in your KMS key-policy condition so the key is
    scoped to this compartment. On GCP and Azure, Anthropic enforces the compartment
    binding automatically; you do not need to reference this value in your key
    configuration. See the CMEK integration guide for the required key
    configuration; unless your organization is on Claude Platform on AWS, it
    includes a separate value used during key validation. On Claude Platform on AWS
    there is no separate validation value: your organization's own key is validated
    against this Workspace's own value when it is attached, so if its key policy
    uses the compartment condition, add this value to it before attaching the key.

  - `CreatedAt Time`

    RFC 3339 datetime string indicating when the Workspace was created.

    format: date-time

  - `DataResidency DataResidency`

    Data residency configuration.

    - `AllowedInferenceGeos DataResidencyAllowedInferenceGeosUnion`

      Permitted inference geo values. 'unrestricted' means all geos are allowed.

      - `[]AllowedInferenceGeo`

        - `const AllowedInferenceGeoGlobal AllowedInferenceGeo = "global"`

        - `const AllowedInferenceGeoUs AllowedInferenceGeo = "us"`

      - `Unrestricted`

    - `DefaultInferenceGeo DataResidencyDefaultInferenceGeo`

      Default inference geo applied when requests omit the parameter.

      - `const DataResidencyDefaultInferenceGeoGlobal DataResidencyDefaultInferenceGeo = "global"`

      - `const DataResidencyDefaultInferenceGeoUs DataResidencyDefaultInferenceGeo = "us"`

    - `WorkspaceGeo DataResidencyWorkspaceGeo`

      Geographic region for workspace data storage. Immutable after creation.

  - `DisplayColor string`

    Hex color code representing the Workspace in the Anthropic Console.

  - `ExternalKeyID string`

    ID of the customer-managed encryption key (CMEK) configuration to use for this
    Workspace. Setting this field requires CMEK to be enabled for your
    organization. When set, data stored for this Workspace is encrypted with the
    referenced key. Create key configurations with the External Keys API. On
    Claude Platform on AWS the value for an AWS KMS key is the key's ARN, and your
    organization's own key must be a single-Region key in the same Region as the
    Workspace. If that key is outside the Workspace's AWS account, it can be attached
    only by updating an active Workspace. On that platform the key is validated
    against this Workspace when it is attached, so a key-policy problem is reported
    as an error on this request. This field is write-once: once a key is attached to
    a Workspace it cannot be detached or replaced. To rotate key material, rotate
    the underlying key on your cloud KMS; the `external_key_id` stays the same.

  - `Name string`

    Name of the Workspace.

  - `Tags map[string]string`

    User-defined tags as string key-value pairs. Keys may not begin with `anthropic`.

  - `UserProfileID string`

    ID of the user profile attached to the Workspace, or null if it has none. Every inference request through a Workspace that has a user profile must name that profile.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeAccessTransparencyRequired` (HTTP status 400, error code `access_transparency_required`)

  The request needs Access Transparency, which is off, and can't turn it on. The error's `message` says what to do next.

- `ErrorCodeBAAConfirmationRequired` (HTTP status 400, error code `baa_confirmation_required`)

  The organization has a Business Associate Agreement (BAA), which does not cover Enterprise Frontier Safeguards, so the request changed nothing. Make the change in the Claude Console and confirm that no protected health information (PHI) will be sent to the Workspace.

- `ErrorCodeExternalKeyValidationFailed` (HTTP status 400, error code `external_key_validation_failed`)

  The External Key failed Anthropic's validation, so the request was refused. The message gives the reason, if there is one.

- `ErrorCodeExternalKeyValidationTimedOut` (HTTP status 400, error code `external_key_validation_timed_out`)

  Anthropic's validation of the External Key did not finish in time, so the request was refused. Wait a moment, then send the request again.

- `ErrorCodeKeyProfileMismatch` (HTTP status 400, error code `key_profile_mismatch`)

  After this request, the External Key and the Workspace would not have the same user profile. A key and its Workspace must have the same user profile, or both have none.

- `ErrorCodeStorageProfileMismatch` (HTTP status 400, error code `storage_profile_mismatch`)

  The Workspace's storage and its user profile don't match: the Workspace and its storage must have the same user profile, or both have none.

- `ErrorCodeUserProfileCleared` (HTTP status 400, error code `user_profile_cleared`)

  An earlier delete of a user profile removed it from the Workspace, and a user profile can't be attached to that Workspace again. Create a new Workspace for the user profile.

- `ErrorCodeUserProfileNotFound` (HTTP status 400, error code `user_profile_not_found`)

  The request depends on a user profile that does not exist in the organization or is no longer active. The request either names this user profile by ID, or names a resource, such as an External Key, that is bound to it.

- `ErrorCodeWorkspacePolicyViolation` (HTTP status 400, error code `workspace_policy_violation`)

  The request breaks the organization's Workspace Policy. The message says which rule it broke; an organization admin can see and change the policy in the Console.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `ErrorCodeExternalKeyChanged` (HTTP status 409, error code `external_key_changed`)

  The external key changed while the request was validating it. Send the request again.

- `ErrorCodeChangeOutcomeUnknown` (HTTP status 503, error code `change_outcome_unknown`)

  Some of the request's changes may have been saved and others not. Send the same request again to finish it; changes already saved aren't repeated.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	workspace, err := client.Organization.Workspaces.Update(
		context.TODO(),
		"workspace_id",
		anthropic.OrganizationWorkspaceUpdateParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", workspace.ID)
}
```

##### Response (200)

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

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	workspace, err := client.Organization.Workspaces.Update(
		context.TODO(),
		"workspace_id",
		anthropic.OrganizationWorkspaceUpdateParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", workspace.ID)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	workspace, err := client.Organization.Workspaces.Update(
		context.TODO(),
		"workspace_id",
		anthropic.OrganizationWorkspaceUpdateParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", workspace.ID)
}
```

### Archive Workspace

`client.Organization.Workspaces.Archive(ctx, workspaceID) (*Workspace, error)`

**POST** `/v1/organizations/workspaces/{workspace_id}/archive`

Archive Workspace

#### Parameters

- `workspaceID string` (path parameter)

#### Returns

- `type Workspace`

  - `Type Workspace`

    Object type.

    For Workspaces, this is always `"workspace"`.

    default: workspace

  - `ID string`

    ID of the Workspace.

  - `ArchivedAt Time`

    RFC 3339 datetime string indicating when the Workspace was archived, or `null` if the Workspace is not archived.

    format: date-time

  - `CompartmentID string`

    Identifier for this Workspace's encryption compartment. When you configure an
    AWS KMS customer-managed encryption key (CMEK) that isn't bound to a user
    profile, reference this value in your KMS key-policy condition so the key is
    scoped to this compartment. On GCP and Azure, Anthropic enforces the compartment
    binding automatically; you do not need to reference this value in your key
    configuration. See the CMEK integration guide for the required key
    configuration; unless your organization is on Claude Platform on AWS, it
    includes a separate value used during key validation. On Claude Platform on AWS
    there is no separate validation value: your organization's own key is validated
    against this Workspace's own value when it is attached, so if its key policy
    uses the compartment condition, add this value to it before attaching the key.

  - `CreatedAt Time`

    RFC 3339 datetime string indicating when the Workspace was created.

    format: date-time

  - `DataResidency DataResidency`

    Data residency configuration.

    - `AllowedInferenceGeos DataResidencyAllowedInferenceGeosUnion`

      Permitted inference geo values. 'unrestricted' means all geos are allowed.

      - `[]AllowedInferenceGeo`

        - `const AllowedInferenceGeoGlobal AllowedInferenceGeo = "global"`

        - `const AllowedInferenceGeoUs AllowedInferenceGeo = "us"`

      - `Unrestricted`

    - `DefaultInferenceGeo DataResidencyDefaultInferenceGeo`

      Default inference geo applied when requests omit the parameter.

      - `const DataResidencyDefaultInferenceGeoGlobal DataResidencyDefaultInferenceGeo = "global"`

      - `const DataResidencyDefaultInferenceGeoUs DataResidencyDefaultInferenceGeo = "us"`

    - `WorkspaceGeo DataResidencyWorkspaceGeo`

      Geographic region for workspace data storage. Immutable after creation.

  - `DisplayColor string`

    Hex color code representing the Workspace in the Anthropic Console.

  - `ExternalKeyID string`

    ID of the customer-managed encryption key (CMEK) configuration to use for this
    Workspace. Setting this field requires CMEK to be enabled for your
    organization. When set, data stored for this Workspace is encrypted with the
    referenced key. Create key configurations with the External Keys API. On
    Claude Platform on AWS the value for an AWS KMS key is the key's ARN, and your
    organization's own key must be a single-Region key in the same Region as the
    Workspace. If that key is outside the Workspace's AWS account, it can be attached
    only by updating an active Workspace. On that platform the key is validated
    against this Workspace when it is attached, so a key-policy problem is reported
    as an error on this request. This field is write-once: once a key is attached to
    a Workspace it cannot be detached or replaced. To rotate key material, rotate
    the underlying key on your cloud KMS; the `external_key_id` stays the same.

  - `Name string`

    Name of the Workspace.

  - `Tags map[string]string`

    User-defined tags as string key-value pairs. Keys may not begin with `anthropic`.

  - `UserProfileID string`

    ID of the user profile attached to the Workspace, or null if it has none. Every inference request through a Workspace that has a user profile must name that profile.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `ErrorCodeStorageAttachedDuringArchive` (HTTP status 409, error code `storage_attached_during_archive`)

  The Workspace was archived, but External Storage was attached to it during the archive and is still attached. To detach it, archive the Workspace again as a caller with the `data-controls:external-storage:attach` permission.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	workspace, err := client.Organization.Workspaces.Archive(context.TODO(), "workspace_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", workspace.ID)
}
```

##### Response (200)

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

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	workspace, err := client.Organization.Workspaces.Archive(context.TODO(), "workspace_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", workspace.ID)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	workspace, err := client.Organization.Workspaces.Archive(context.TODO(), "workspace_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", workspace.ID)
}
```

## Organization › Workspaces › Rate Limits

### List Workspace Rate Limits

`client.Organization.Workspaces.RateLimits.List(ctx, workspaceID, query) (*PageCursor[WorkspaceRateLimit], error)`

**GET** `/v1/organizations/workspaces/{workspace_id}/rate_limits`

List a workspace's rate limits.

By default, returns only the groups and limiter types that have a
workspace-level override. With `include_inherited=true`, returns every
group with organization-level limits the workspace can see, listing for
each the values it inherits from the organization as well as its own
overrides. Each value's `source` says which it is.

When `limit` is omitted, every matching entry is returned in a single
page; when `limit` truncates the result, follow `next_page` to fetch
the remaining entries.

#### Parameters

- `workspaceID string` (path parameter)

  The ID of the workspace.

- `query OrganizationWorkspaceRateLimitListParams`

  - `GroupType OrganizationWorkspaceRateLimitListParamsGroupType Optional` (query parameter)

    Filter by group type.

    - `const OrganizationWorkspaceRateLimitListParamsGroupTypeBatch OrganizationWorkspaceRateLimitListParamsGroupType = "batch"`

    - `const OrganizationWorkspaceRateLimitListParamsGroupTypeFiles OrganizationWorkspaceRateLimitListParamsGroupType = "files"`

    - `const OrganizationWorkspaceRateLimitListParamsGroupTypeModelGroup OrganizationWorkspaceRateLimitListParamsGroupType = "model_group"`

    - `const OrganizationWorkspaceRateLimitListParamsGroupTypeSkills OrganizationWorkspaceRateLimitListParamsGroupType = "skills"`

    - `const OrganizationWorkspaceRateLimitListParamsGroupTypeTokenCount OrganizationWorkspaceRateLimitListParamsGroupType = "token_count"`

    - `const OrganizationWorkspaceRateLimitListParamsGroupTypeWebSearch OrganizationWorkspaceRateLimitListParamsGroupType = "web_search"`

  - `IncludeInherited param.Opt[bool] Optional` (query parameter)

    Also list the limiter values the workspace inherits from the organization, including groups with no workspace-level override.

  - `Limit param.Opt[int64] Optional` (query parameter)

    Maximum number of items to return per page. Ranges from `1` to `1000`.

    When omitted, every remaining entry is returned in a single page and `next_page` is `null`.

    minimum: 1, maximum: 1000

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page`.

#### Returns

- `type WorkspaceRateLimit`

  - `Type WorkspaceRateLimit`

    Object type. Always `workspace_rate_limit` for workspace rate-limit entries.

    default: workspace_rate_limit

  - `Group WorkspaceRateLimitGroupUnion`

    The rate-limit group this entry's limits apply to.

    - `type OrganizationRateLimitModelGroup`

      - `Type ModelGroup`

        Always `model_group`: a family of models.

        default: model_group

      - `ID string`

        Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

      - `DisplayName string`

        Human-readable name of the model group (for example, `Claude Sonnet 4.x`). For display only; it may change.

    - `type OrganizationRateLimitBatchGroup`

      - `Type Batch`

        Always `batch`: the Message Batches API.

        default: batch

      - `ID string`

        Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

    - `type OrganizationRateLimitTokenCountGroup`

      - `Type TokenCount`

        Always `token_count`: the Token Count API.

        default: token_count

      - `ID string`

        Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

    - `type OrganizationRateLimitFilesGroup`

      - `Type Files`

        Always `files`: the Files API.

        default: files

      - `ID string`

        Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

    - `type OrganizationRateLimitSkillsGroup`

      - `Type Skills`

        Always `skills`: the Skills API.

        default: skills

      - `ID string`

        Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

    - `type OrganizationRateLimitWebSearchGroup`

      - `Type WebSearch`

        Always `web_search`: the Messages API web search tool.

        default: web_search

      - `ID string`

        Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

  - `Limits []WorkspaceRateLimitValue`

    The workspace's limiter values for this group. By default only the limiter types with a workspace-level override are listed. With `include_inherited` set to `true`, the limiter types the workspace inherits from the organization are listed too, each marked by `source`.

    - `Type string`

      The limiter type (for example, `requests_per_minute` or `input_tokens_per_minute_cache_aware`).

    - `OrgLimit int64`

      The organization-level value for the same limiter type, for reference. `null` when the organization has no limit configured for this limiter type.

    - `Source WorkspaceRateLimitValueSourceUnion`

      Where `value` comes from. `organization` values are listed only when `include_inherited` is `true`, and then `value` equals `org_limit`.

      - `type WorkspaceRateLimitWorkspaceSource`

        - `Type Workspace`

          Always `workspace`: a workspace-level override is stored.

          default: workspace

      - `type WorkspaceRateLimitOrganizationSource`

        - `Type Organization`

          Always `organization`: no workspace-level override is stored, so the organization's value applies.

          default: organization

    - `Value int64`

      The workspace's value for this limiter type: the workspace-level override when `source.type` is `workspace`, otherwise the organization's value.

  - `Models []string`

    Model names this entry's limits apply to, including aliases. `null` when `group.type` is not `"model_group"`. The list covers the models this workspace has access to, so it can differ between workspaces.

  - `RateLimitID string`

    The `id` of the organization's RateLimit entry this entry applies to.

  - `WorkspaceID string`

    ID of the Workspace this entry applies to.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Workspaces.RateLimits.List(
		context.TODO(),
		"workspace_id",
		anthropic.OrganizationWorkspaceRateLimitListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	page, err := client.Organization.Workspaces.RateLimits.List(
		context.TODO(),
		"workspace_id",
		anthropic.OrganizationWorkspaceRateLimitListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	page, err := client.Organization.Workspaces.RateLimits.List(
		context.TODO(),
		"workspace_id",
		anthropic.OrganizationWorkspaceRateLimitListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

### Set Workspace Rate Limits

`client.Organization.Workspaces.RateLimits.Update(ctx, rateLimitID, params) (*WorkspaceRateLimit, error)`

**POST** `/v1/organizations/workspaces/{workspace_id}/rate_limits/{rate_limit_id}`

Set or clear rate-limit overrides for one rate-limit group in a workspace.

Only the limiter types named in `limits` change: an integer `value` sets
that type's override and `null` clears it. Types not named keep their
current value. A value above the organization's own limit is stored, but
the organization limit still applies, so the lower of the two is
enforced.

Returns the targeted group's entry with this request applied, in the shape
`GET /v1/organizations/workspaces/{workspace_id}/rate_limits` returns.
Changes take effect within about an hour.

#### Parameters

- `rateLimitID string` (path parameter)

  The `id` of the organization's rate-limit entry to set overrides for.

- `params OrganizationWorkspaceRateLimitUpdateParams`

  - `WorkspaceID string` (path parameter)

    The ID of the workspace.

  - `Limits []WorkspaceRateLimitUpdateValueParam`

    Limits to set or clear. Unspecified limit types are unchanged.

    minItems: 1, maxItems: 16

    - `Type WorkspaceRateLimitType`

      Rate limiter type. `input_tokens_per_minute` counts every input token, cache reads included. `input_tokens_per_minute_cache_aware` does not count cache reads, and on current models the organization's input-token limit usually has this type. A workspace limit of either type applies alongside the organization's limit, not in place of it. Because cache reads count toward an `input_tokens_per_minute` limit, it can reject requests that read mostly from the cache while the organization's limit still has room.

      - `const WorkspaceRateLimitTypeFastItpmca WorkspaceRateLimitType = "fast_itpmca"`

      - `const WorkspaceRateLimitTypeFastOtpm WorkspaceRateLimitType = "fast_otpm"`

      - `const WorkspaceRateLimitTypeInputTokensPerMinute WorkspaceRateLimitType = "input_tokens_per_minute"`

      - `const WorkspaceRateLimitTypeInputTokensPerMinuteCacheAware WorkspaceRateLimitType = "input_tokens_per_minute_cache_aware"`

      - `const WorkspaceRateLimitTypeOutputTokensPerMinute WorkspaceRateLimitType = "output_tokens_per_minute"`

      - `const WorkspaceRateLimitTypeRequestsPerMinute WorkspaceRateLimitType = "requests_per_minute"`

      - `const WorkspaceRateLimitTypeTokensPerDay WorkspaceRateLimitType = "tokens_per_day"`

      - `const WorkspaceRateLimitTypeTokensPerMinute WorkspaceRateLimitType = "tokens_per_minute"`

      - `const WorkspaceRateLimitTypeToolUsesPerSecond WorkspaceRateLimitType = "tool_uses_per_second"`

    - `Value int64`

      New limit value. Set to null to clear the workspace override and fall back to the organization limit.

      minimum: 0, maximum: 9007199254740991

#### Returns

- `type WorkspaceRateLimit`

  - `Type WorkspaceRateLimit`

    Object type. Always `workspace_rate_limit` for workspace rate-limit entries.

    default: workspace_rate_limit

  - `Group WorkspaceRateLimitGroupUnion`

    The rate-limit group this entry's limits apply to.

    - `type OrganizationRateLimitModelGroup`

      - `Type ModelGroup`

        Always `model_group`: a family of models.

        default: model_group

      - `ID string`

        Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

      - `DisplayName string`

        Human-readable name of the model group (for example, `Claude Sonnet 4.x`). For display only; it may change.

    - `type OrganizationRateLimitBatchGroup`

      - `Type Batch`

        Always `batch`: the Message Batches API.

        default: batch

      - `ID string`

        Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

    - `type OrganizationRateLimitTokenCountGroup`

      - `Type TokenCount`

        Always `token_count`: the Token Count API.

        default: token_count

      - `ID string`

        Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

    - `type OrganizationRateLimitFilesGroup`

      - `Type Files`

        Always `files`: the Files API.

        default: files

      - `ID string`

        Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

    - `type OrganizationRateLimitSkillsGroup`

      - `Type Skills`

        Always `skills`: the Skills API.

        default: skills

      - `ID string`

        Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

    - `type OrganizationRateLimitWebSearchGroup`

      - `Type WebSearch`

        Always `web_search`: the Messages API web search tool.

        default: web_search

      - `ID string`

        Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

  - `Limits []WorkspaceRateLimitValue`

    The workspace's limiter values for this group. By default only the limiter types with a workspace-level override are listed. With `include_inherited` set to `true`, the limiter types the workspace inherits from the organization are listed too, each marked by `source`.

    - `Type string`

      The limiter type (for example, `requests_per_minute` or `input_tokens_per_minute_cache_aware`).

    - `OrgLimit int64`

      The organization-level value for the same limiter type, for reference. `null` when the organization has no limit configured for this limiter type.

    - `Source WorkspaceRateLimitValueSourceUnion`

      Where `value` comes from. `organization` values are listed only when `include_inherited` is `true`, and then `value` equals `org_limit`.

      - `type WorkspaceRateLimitWorkspaceSource`

        - `Type Workspace`

          Always `workspace`: a workspace-level override is stored.

          default: workspace

      - `type WorkspaceRateLimitOrganizationSource`

        - `Type Organization`

          Always `organization`: no workspace-level override is stored, so the organization's value applies.

          default: organization

    - `Value int64`

      The workspace's value for this limiter type: the workspace-level override when `source.type` is `workspace`, otherwise the organization's value.

  - `Models []string`

    Model names this entry's limits apply to, including aliases. `null` when `group.type` is not `"model_group"`. The list covers the models this workspace has access to, so it can differ between workspaces.

  - `RateLimitID string`

    The `id` of the organization's RateLimit entry this entry applies to.

  - `WorkspaceID string`

    ID of the Workspace this entry applies to.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	workspaceRateLimit, err := client.Organization.Workspaces.RateLimits.Update(
		context.TODO(),
		"rate_limit_id",
		anthropic.OrganizationWorkspaceRateLimitUpdateParams{
			WorkspaceID: "workspace_id",
			Limits: []anthropic.WorkspaceRateLimitUpdateValueParam{{
				Type:  anthropic.WorkspaceRateLimitTypeFastItpmca,
				Value: anthropic.Int(0),
			}},
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", workspaceRateLimit.RateLimitID)
}
```

##### Response (200)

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

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	workspaceRateLimit, err := client.Organization.Workspaces.RateLimits.Update(
		context.TODO(),
		"rate_limit_id",
		anthropic.OrganizationWorkspaceRateLimitUpdateParams{
			WorkspaceID: "workspace_id",
			Limits: []anthropic.WorkspaceRateLimitUpdateValueParam{{
				Type:  anthropic.WorkspaceRateLimitTypeFastItpmca,
				Value: anthropic.Int(0),
			}},
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", workspaceRateLimit.RateLimitID)
}
```

## Organization › Workspaces › Members

### List Workspace Members

`client.Organization.Workspaces.Members.List(ctx, workspaceID, query) (*Page[WorkspaceMember], error)`

**GET** `/v1/organizations/workspaces/{workspace_id}/members`

List Workspace Members

#### Parameters

- `workspaceID string` (path parameter)

  ID of the Workspace.

- `query OrganizationWorkspaceMemberListParams`

  - `AfterID param.Opt[string] Optional` (query parameter)

    ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately after this object.

  - `BeforeID param.Opt[string] Optional` (query parameter)

    ID of the object to use as a cursor for pagination. When provided, returns the page of results immediately before this object.

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of items to return per page.

    Defaults to `20`. Ranges from `1` to `1000`.

    minimum: 1, maximum: 1000

#### Returns

- `type WorkspaceMember`

  - `Type WorkspaceMember`

    Object type.

    For Workspace Members, this is always `"workspace_member"`.

    default: workspace_member

  - `UserID string`

    ID of the User.

  - `WorkspaceID string`

    ID of the Workspace.

  - `WorkspaceRole WorkspaceRole`

    Role of the Workspace Member.

    - `const WorkspaceRoleWorkspaceAdmin WorkspaceRole = "workspace_admin"`

    - `const WorkspaceRoleWorkspaceBilling WorkspaceRole = "workspace_billing"`

    - `const WorkspaceRoleWorkspaceDeveloper WorkspaceRole = "workspace_developer"`

    - `const WorkspaceRoleWorkspaceRestrictedDeveloper WorkspaceRole = "workspace_restricted_developer"`

    - `const WorkspaceRoleWorkspaceUser WorkspaceRole = "workspace_user"`

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Workspaces.Members.List(
		context.TODO(),
		"workspace_id",
		anthropic.OrganizationWorkspaceMemberListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

### Create Workspace Member

`client.Organization.Workspaces.Members.Add(ctx, workspaceID, body) (*WorkspaceMember, error)`

**POST** `/v1/organizations/workspaces/{workspace_id}/members`

Create Workspace Member

#### Parameters

- `workspaceID string` (path parameter)

  ID of the Workspace.

- `body OrganizationWorkspaceMemberAddParams`

  - `UserID string`

    ID of the User.

  - `WorkspaceRole NoBillingWorkspaceRole`

    Role of the new Workspace Member. Cannot be `workspace_billing`.

#### Returns

- `type WorkspaceMember`

  - `Type WorkspaceMember`

    Object type.

    For Workspace Members, this is always `"workspace_member"`.

    default: workspace_member

  - `UserID string`

    ID of the User.

  - `WorkspaceID string`

    ID of the Workspace.

  - `WorkspaceRole WorkspaceRole`

    Role of the Workspace Member.

    - `const WorkspaceRoleWorkspaceAdmin WorkspaceRole = "workspace_admin"`

    - `const WorkspaceRoleWorkspaceBilling WorkspaceRole = "workspace_billing"`

    - `const WorkspaceRoleWorkspaceDeveloper WorkspaceRole = "workspace_developer"`

    - `const WorkspaceRoleWorkspaceRestrictedDeveloper WorkspaceRole = "workspace_restricted_developer"`

    - `const WorkspaceRoleWorkspaceUser WorkspaceRole = "workspace_user"`

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeWorkspaceMemberLimitExceeded` (HTTP status 400, error code `workspace_member_limit_exceeded`)

  The workspace has reached the member limit that Anthropic set for it.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	workspaceMember, err := client.Organization.Workspaces.Members.Add(
		context.TODO(),
		"workspace_id",
		anthropic.OrganizationWorkspaceMemberAddParams{
			UserID:        "user_01WxYzAbCdEfGhJkMnPqRsTu",
			WorkspaceRole: anthropic.NoBillingWorkspaceRoleWorkspaceAdmin,
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", workspaceMember.UserID)
}
```

##### Response (200)

```json
{
  "type": "workspace_member",
  "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
  "workspace_id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx",
  "workspace_role": "workspace_admin"
}
```

### Get Workspace Member

`client.Organization.Workspaces.Members.Get(ctx, userID, query) (*WorkspaceMember, error)`

**GET** `/v1/organizations/workspaces/{workspace_id}/members/{user_id}`

Get Workspace Member

#### Parameters

- `userID string` (path parameter)

  ID of the User.

- `query OrganizationWorkspaceMemberGetParams`

  - `WorkspaceID string` (path parameter)

    ID of the Workspace.

#### Returns

- `type WorkspaceMember`

  - `Type WorkspaceMember`

    Object type.

    For Workspace Members, this is always `"workspace_member"`.

    default: workspace_member

  - `UserID string`

    ID of the User.

  - `WorkspaceID string`

    ID of the Workspace.

  - `WorkspaceRole WorkspaceRole`

    Role of the Workspace Member.

    - `const WorkspaceRoleWorkspaceAdmin WorkspaceRole = "workspace_admin"`

    - `const WorkspaceRoleWorkspaceBilling WorkspaceRole = "workspace_billing"`

    - `const WorkspaceRoleWorkspaceDeveloper WorkspaceRole = "workspace_developer"`

    - `const WorkspaceRoleWorkspaceRestrictedDeveloper WorkspaceRole = "workspace_restricted_developer"`

    - `const WorkspaceRoleWorkspaceUser WorkspaceRole = "workspace_user"`

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	workspaceMember, err := client.Organization.Workspaces.Members.Get(
		context.TODO(),
		"user_id",
		anthropic.OrganizationWorkspaceMemberGetParams{
			WorkspaceID: "workspace_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", workspaceMember.UserID)
}
```

##### Response (200)

```json
{
  "type": "workspace_member",
  "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
  "workspace_id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx",
  "workspace_role": "workspace_admin"
}
```

### Update Workspace Member

`client.Organization.Workspaces.Members.Update(ctx, userID, params) (*WorkspaceMember, error)`

**POST** `/v1/organizations/workspaces/{workspace_id}/members/{user_id}`

Update Workspace Member

#### Parameters

- `userID string` (path parameter)

  ID of the User.

- `params OrganizationWorkspaceMemberUpdateParams`

  - `WorkspaceID string` (path parameter)

    ID of the Workspace.

  - `WorkspaceRole WorkspaceRole`

    New workspace role for the User.

#### Returns

- `type WorkspaceMember`

  - `Type WorkspaceMember`

    Object type.

    For Workspace Members, this is always `"workspace_member"`.

    default: workspace_member

  - `UserID string`

    ID of the User.

  - `WorkspaceID string`

    ID of the Workspace.

  - `WorkspaceRole WorkspaceRole`

    Role of the Workspace Member.

    - `const WorkspaceRoleWorkspaceAdmin WorkspaceRole = "workspace_admin"`

    - `const WorkspaceRoleWorkspaceBilling WorkspaceRole = "workspace_billing"`

    - `const WorkspaceRoleWorkspaceDeveloper WorkspaceRole = "workspace_developer"`

    - `const WorkspaceRoleWorkspaceRestrictedDeveloper WorkspaceRole = "workspace_restricted_developer"`

    - `const WorkspaceRoleWorkspaceUser WorkspaceRole = "workspace_user"`

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeWorkspaceMemberLimitExceeded` (HTTP status 400, error code `workspace_member_limit_exceeded`)

  The workspace has reached the member limit that Anthropic set for it.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	workspaceMember, err := client.Organization.Workspaces.Members.Update(
		context.TODO(),
		"user_id",
		anthropic.OrganizationWorkspaceMemberUpdateParams{
			WorkspaceID:   "workspace_id",
			WorkspaceRole: anthropic.WorkspaceRoleWorkspaceAdmin,
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", workspaceMember.UserID)
}
```

##### Response (200)

```json
{
  "type": "workspace_member",
  "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
  "workspace_id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx",
  "workspace_role": "workspace_admin"
}
```

### Delete Workspace Member

`client.Organization.Workspaces.Members.Remove(ctx, userID, body) (*OrganizationWorkspaceMemberRemoveResponse, error)`

**DELETE** `/v1/organizations/workspaces/{workspace_id}/members/{user_id}`

Delete Workspace Member

#### Parameters

- `userID string` (path parameter)

  ID of the User.

- `body OrganizationWorkspaceMemberRemoveParams`

  - `WorkspaceID string` (path parameter)

    ID of the Workspace.

#### Returns

- `type OrganizationWorkspaceMemberRemoveResponse`

  - `Type WorkspaceMemberDeleted`

    Deleted object type.

    For Workspace Members, this is always `"workspace_member_deleted"`.

    default: workspace_member_deleted

  - `UserID string`

    ID of the User.

  - `WorkspaceID string`

    ID of the Workspace.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	member, err := client.Organization.Workspaces.Members.Remove(
		context.TODO(),
		"user_id",
		anthropic.OrganizationWorkspaceMemberRemoveParams{
			WorkspaceID: "workspace_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", member.UserID)
}
```

##### Response (200)

```json
{
  "type": "workspace_member_deleted",
  "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
  "workspace_id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx"
}
```

## Organization › Workspaces › Service Accounts

### List Service Account Workspace Members

`client.Organization.Workspaces.ServiceAccounts.List(ctx, workspaceID, query) (*PageCursor[ServiceAccountWorkspaceMember], error)`

**GET** `/v1/organizations/workspaces/{workspace_id}/service_accounts`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

List the service accounts that are members of a workspace.

Each entry includes the service account's `workspace_role`. Use `limit`
and the `next_page` cursor to paginate. Archived workspaces return 400;
use `GET /service_accounts/{id}/workspaces` to audit memberships of an
archived workspace. The implicit default-workspace membership is not
included in this list. Memberships of archived service accounts are
omitted from the results.

#### Parameters

- `workspaceID string` (path parameter)

  ID of the workspace.

- `query OrganizationWorkspaceServiceAccountListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of results per page.

    minimum: 1, maximum: 100

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page`.

#### Returns

- `type ServiceAccountWorkspaceMember`

  - `Type ServiceAccountWorkspaceMember`

    default: service_account_workspace_member

  - `CreatedByActorID string`

    Tagged ID (`user_...`/`svac_...`) of the actor who created this membership.

  - `Implicit bool`

    True when this is the implicit default-workspace membership every service account has when no explicit membership exists. Implicit memberships have role `workspace_user` and cannot be removed.

  - `ServiceAccountID string`

    Tagged service account ID (`svac_...`).

  - `WorkspaceID string`

    Tagged workspace ID (`wrkspc_...`).

  - `WorkspaceRole WorkspaceRole`

    Role of the service account in this workspace. Service accounts cannot hold the `workspace_billing` role.

    - `const WorkspaceRoleWorkspaceAdmin WorkspaceRole = "workspace_admin"`

    - `const WorkspaceRoleWorkspaceBilling WorkspaceRole = "workspace_billing"`

    - `const WorkspaceRoleWorkspaceDeveloper WorkspaceRole = "workspace_developer"`

    - `const WorkspaceRoleWorkspaceRestrictedDeveloper WorkspaceRole = "workspace_restricted_developer"`

    - `const WorkspaceRoleWorkspaceUser WorkspaceRole = "workspace_user"`

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Workspaces.ServiceAccounts.List(
		context.TODO(),
		"workspace_id",
		anthropic.OrganizationWorkspaceServiceAccountListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

### Create Service Account Workspace Member

`client.Organization.Workspaces.ServiceAccounts.Add(ctx, workspaceID, body) (*ServiceAccountWorkspaceMember, error)`

**POST** `/v1/organizations/workspaces/{workspace_id}/service_accounts`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

Add a service account to a workspace with the given `workspace_role`.

The role determines what the service account can do in the workspace and
which workspace-scoped permissions it can be granted when authenticating
through federation. Every service account is already an implicit
`workspace_user` member of the default workspace; adding it explicitly
assigns a chosen role. If the service account is already an explicit
member of the workspace, its `workspace_role` is replaced with the
value supplied here. Archived workspaces return 400. Archived service
accounts cannot be added and are rejected.

#### Parameters

- `workspaceID string` (path parameter)

  ID of the workspace.

- `body OrganizationWorkspaceServiceAccountAddParams`

  - `ServiceAccountID string`

    Tagged service account ID to add.

  - `WorkspaceRole NoBillingWorkspaceRole`

    Role to assign to the service account in this workspace.

#### Returns

- `type ServiceAccountWorkspaceMember`

  - `Type ServiceAccountWorkspaceMember`

    default: service_account_workspace_member

  - `CreatedByActorID string`

    Tagged ID (`user_...`/`svac_...`) of the actor who created this membership.

  - `Implicit bool`

    True when this is the implicit default-workspace membership every service account has when no explicit membership exists. Implicit memberships have role `workspace_user` and cannot be removed.

  - `ServiceAccountID string`

    Tagged service account ID (`svac_...`).

  - `WorkspaceID string`

    Tagged workspace ID (`wrkspc_...`).

  - `WorkspaceRole WorkspaceRole`

    Role of the service account in this workspace. Service accounts cannot hold the `workspace_billing` role.

    - `const WorkspaceRoleWorkspaceAdmin WorkspaceRole = "workspace_admin"`

    - `const WorkspaceRoleWorkspaceBilling WorkspaceRole = "workspace_billing"`

    - `const WorkspaceRoleWorkspaceDeveloper WorkspaceRole = "workspace_developer"`

    - `const WorkspaceRoleWorkspaceRestrictedDeveloper WorkspaceRole = "workspace_restricted_developer"`

    - `const WorkspaceRoleWorkspaceUser WorkspaceRole = "workspace_user"`

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	serviceAccountWorkspaceMember, err := client.Organization.Workspaces.ServiceAccounts.Add(
		context.TODO(),
		"workspace_id",
		anthropic.OrganizationWorkspaceServiceAccountAddParams{
			ServiceAccountID: "svac_01SDCCSbTxrXDpWc1phhtcfK",
			WorkspaceRole:    anthropic.NoBillingWorkspaceRoleWorkspaceAdmin,
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", serviceAccountWorkspaceMember.CreatedByActorID)
}
```

##### Response (200)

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

### Get Service Account Workspace Member

`client.Organization.Workspaces.ServiceAccounts.Get(ctx, serviceAccountID, query) (*ServiceAccountWorkspaceMember, error)`

**GET** `/v1/organizations/workspaces/{workspace_id}/service_accounts/{service_account_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

Retrieve a service account's membership in a workspace.

Returns the membership record, including the service account's
`workspace_role` in this workspace. Archived workspaces return 400. For
the default workspace, returns the implicit (`implicit: true`)
membership when no explicit membership exists; an explicitly added
membership is returned with its assigned role. An archived service
account returns 404.

#### Parameters

- `serviceAccountID string` (path parameter)

  ID of the service account.

- `query OrganizationWorkspaceServiceAccountGetParams`

  - `WorkspaceID string` (path parameter)

    ID of the workspace.

#### Returns

- `type ServiceAccountWorkspaceMember`

  - `Type ServiceAccountWorkspaceMember`

    default: service_account_workspace_member

  - `CreatedByActorID string`

    Tagged ID (`user_...`/`svac_...`) of the actor who created this membership.

  - `Implicit bool`

    True when this is the implicit default-workspace membership every service account has when no explicit membership exists. Implicit memberships have role `workspace_user` and cannot be removed.

  - `ServiceAccountID string`

    Tagged service account ID (`svac_...`).

  - `WorkspaceID string`

    Tagged workspace ID (`wrkspc_...`).

  - `WorkspaceRole WorkspaceRole`

    Role of the service account in this workspace. Service accounts cannot hold the `workspace_billing` role.

    - `const WorkspaceRoleWorkspaceAdmin WorkspaceRole = "workspace_admin"`

    - `const WorkspaceRoleWorkspaceBilling WorkspaceRole = "workspace_billing"`

    - `const WorkspaceRoleWorkspaceDeveloper WorkspaceRole = "workspace_developer"`

    - `const WorkspaceRoleWorkspaceRestrictedDeveloper WorkspaceRole = "workspace_restricted_developer"`

    - `const WorkspaceRoleWorkspaceUser WorkspaceRole = "workspace_user"`

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	serviceAccountWorkspaceMember, err := client.Organization.Workspaces.ServiceAccounts.Get(
		context.TODO(),
		"service_account_id",
		anthropic.OrganizationWorkspaceServiceAccountGetParams{
			WorkspaceID: "workspace_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", serviceAccountWorkspaceMember.CreatedByActorID)
}
```

##### Response (200)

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

### Update Service Account Workspace Member

`client.Organization.Workspaces.ServiceAccounts.Update(ctx, serviceAccountID, params) (*ServiceAccountWorkspaceMember, error)`

**POST** `/v1/organizations/workspaces/{workspace_id}/service_accounts/{service_account_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

Change a service account's role in a workspace.

The new `workspace_role` replaces the current one. Only explicit
memberships can be updated; to set a role on the implicit
default-workspace membership, add the service account explicitly with
`POST /workspaces/{workspace_id}/service_accounts`. Archived workspaces
return 400. Archived service accounts cannot be updated and are
rejected.

#### Parameters

- `serviceAccountID string` (path parameter)

  ID of the service account.

- `params OrganizationWorkspaceServiceAccountUpdateParams`

  - `WorkspaceID string` (path parameter)

    ID of the workspace.

  - `WorkspaceRole NoBillingWorkspaceRole`

    New role for the service account in this workspace.

#### Returns

- `type ServiceAccountWorkspaceMember`

  - `Type ServiceAccountWorkspaceMember`

    default: service_account_workspace_member

  - `CreatedByActorID string`

    Tagged ID (`user_...`/`svac_...`) of the actor who created this membership.

  - `Implicit bool`

    True when this is the implicit default-workspace membership every service account has when no explicit membership exists. Implicit memberships have role `workspace_user` and cannot be removed.

  - `ServiceAccountID string`

    Tagged service account ID (`svac_...`).

  - `WorkspaceID string`

    Tagged workspace ID (`wrkspc_...`).

  - `WorkspaceRole WorkspaceRole`

    Role of the service account in this workspace. Service accounts cannot hold the `workspace_billing` role.

    - `const WorkspaceRoleWorkspaceAdmin WorkspaceRole = "workspace_admin"`

    - `const WorkspaceRoleWorkspaceBilling WorkspaceRole = "workspace_billing"`

    - `const WorkspaceRoleWorkspaceDeveloper WorkspaceRole = "workspace_developer"`

    - `const WorkspaceRoleWorkspaceRestrictedDeveloper WorkspaceRole = "workspace_restricted_developer"`

    - `const WorkspaceRoleWorkspaceUser WorkspaceRole = "workspace_user"`

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	serviceAccountWorkspaceMember, err := client.Organization.Workspaces.ServiceAccounts.Update(
		context.TODO(),
		"service_account_id",
		anthropic.OrganizationWorkspaceServiceAccountUpdateParams{
			WorkspaceID:   "workspace_id",
			WorkspaceRole: anthropic.NoBillingWorkspaceRoleWorkspaceAdmin,
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", serviceAccountWorkspaceMember.CreatedByActorID)
}
```

##### Response (200)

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

### Delete Service Account Workspace Member

`client.Organization.Workspaces.ServiceAccounts.Remove(ctx, serviceAccountID, body) (*OrganizationWorkspaceServiceAccountRemoveResponse, error)`

**DELETE** `/v1/organizations/workspaces/{workspace_id}/service_accounts/{service_account_id}`

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api?sdk_languages=go).

Remove a service account from a workspace.

Removal is idempotent (returns 200 even if the membership was already
removed). A DELETE against the implicit default-workspace membership
returns 200 but is a no-op and the membership persists; deleting an
explicit default-workspace row reverts to the implicit `workspace_user`
membership. Archived workspaces return 400.

#### Parameters

- `serviceAccountID string` (path parameter)

  ID of the service account.

- `body OrganizationWorkspaceServiceAccountRemoveParams`

  - `WorkspaceID string` (path parameter)

    ID of the workspace.

#### Returns

- `type OrganizationWorkspaceServiceAccountRemoveResponse`

  - `Type ServiceAccountWorkspaceMemberDeleted`

    default: service_account_workspace_member_deleted

  - `ServiceAccountID string`

    Tagged service account ID (`svac_...`) named in the delete request. Removal is idempotent; see the endpoint description for the implicit-membership no-op.

  - `WorkspaceID string`

    Tagged workspace ID (`wrkspc_...`) named in the delete request.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	serviceAccount, err := client.Organization.Workspaces.ServiceAccounts.Remove(
		context.TODO(),
		"service_account_id",
		anthropic.OrganizationWorkspaceServiceAccountRemoveParams{
			WorkspaceID: "workspace_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", serviceAccount.ServiceAccountID)
}
```

##### Response (200)

```json
{
  "service_account_id": "service_account_id",
  "type": "service_account_workspace_member_deleted",
  "workspace_id": "workspace_id"
}
```

## Organization › Rate Limits

### List Organization Rate Limits

`client.Organization.RateLimits.List(ctx, query) (*PageCursor[OrganizationRateLimit], error)`

**GET** `/v1/organizations/rate_limits`

List Messages API rate limits for your organization.

Each entry corresponds to one rate-limit group (either a model family
or an API-surface category such as the Message Batches API or the web
search tool) and contains the set of limiter values that apply to it.

When `limit` is omitted, every matching entry is returned in a single
page; when `limit` truncates the result, follow `next_page` to fetch
the remaining entries.

#### Parameters

- `query OrganizationRateLimitListParams`

  - `GroupType OrganizationRateLimitListParamsGroupType Optional` (query parameter)

    Filter by group type.

    - `const OrganizationRateLimitListParamsGroupTypeBatch OrganizationRateLimitListParamsGroupType = "batch"`

    - `const OrganizationRateLimitListParamsGroupTypeFiles OrganizationRateLimitListParamsGroupType = "files"`

    - `const OrganizationRateLimitListParamsGroupTypeModelGroup OrganizationRateLimitListParamsGroupType = "model_group"`

    - `const OrganizationRateLimitListParamsGroupTypeSkills OrganizationRateLimitListParamsGroupType = "skills"`

    - `const OrganizationRateLimitListParamsGroupTypeTokenCount OrganizationRateLimitListParamsGroupType = "token_count"`

    - `const OrganizationRateLimitListParamsGroupTypeWebSearch OrganizationRateLimitListParamsGroupType = "web_search"`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Maximum number of items to return per page. Ranges from `1` to `1000`.

    When omitted, every remaining entry is returned in a single page and `next_page` is `null`.

    minimum: 1, maximum: 1000

  - `Model param.Opt[string] Optional` (query parameter)

    Filter to the single entry containing this model. Accepts full model names and aliases. Returns 404 if the model is not found or has no rate limits for this organization.

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page`.

#### Returns

- `type OrganizationRateLimit`

  - `Type RateLimit`

    Object type. Always `rate_limit` for organization rate-limit entries.

    default: rate_limit

  - `ID string`

    Identifier of this rate-limit entry. It is stable within the organization and differs between organizations; the group's own identifier is `group.id`. Pass it as `rate_limit_id` to set a workspace's overrides for this group.

  - `Group OrganizationRateLimitGroupUnion`

    The rate-limit group this entry's limits apply to.

    - `type OrganizationRateLimitModelGroup`

      - `Type ModelGroup`

        Always `model_group`: a family of models.

        default: model_group

      - `ID string`

        Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

      - `DisplayName string`

        Human-readable name of the model group (for example, `Claude Sonnet 4.x`). For display only; it may change.

    - `type OrganizationRateLimitBatchGroup`

      - `Type Batch`

        Always `batch`: the Message Batches API.

        default: batch

      - `ID string`

        Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

    - `type OrganizationRateLimitTokenCountGroup`

      - `Type TokenCount`

        Always `token_count`: the Token Count API.

        default: token_count

      - `ID string`

        Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

    - `type OrganizationRateLimitFilesGroup`

      - `Type Files`

        Always `files`: the Files API.

        default: files

      - `ID string`

        Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

    - `type OrganizationRateLimitSkillsGroup`

      - `Type Skills`

        Always `skills`: the Skills API.

        default: skills

      - `ID string`

        Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

    - `type OrganizationRateLimitWebSearchGroup`

      - `Type WebSearch`

        Always `web_search`: the Messages API web search tool.

        default: web_search

      - `ID string`

        Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

  - `Limits []OrganizationRateLimitValue`

    The limiter values that apply to this group.

    - `Type string`

      The limiter type (for example, `requests_per_minute` or `input_tokens_per_minute_cache_aware`).

    - `Value int64`

      The configured limit value for this limiter type.

  - `Models []string`

    Model names this entry's limits apply to, including aliases. `null` when `group.type` is not `"model_group"`. The list covers the models your organization has access to, so it can differ between organizations.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.RateLimits.List(context.TODO(), anthropic.OrganizationRateLimitListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	page, err := client.Organization.RateLimits.List(context.TODO(), anthropic.OrganizationRateLimitListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	page, err := client.Organization.RateLimits.List(context.TODO(), anthropic.OrganizationRateLimitListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

## Organization › Compliance Settings

### Get Compliance Settings

`client.Organization.ComplianceSettings.Get(ctx) (*OrganizationComplianceSettings, error)`

**GET** `/v1/organizations/compliance_settings`

Retrieve your organization's Compliance Settings.

Compliance Settings is a singleton resource: there is exactly one per
organization, addressed without an identifier. The `state` field reflects
whether the Compliance API is enabled. An organization with a parent
organization reads the state inherited from the parent's configuration.

#### Returns

- `type OrganizationComplianceSettings`

  - `Type ComplianceSettings`

    default: compliance_settings

  - `State ComplianceSettingsStateUnion`

    Whether the Compliance API is enabled for this organization.

    - `type ComplianceSettingsStateEnabled`

      - `Type Enabled`

        default: enabled

    - `type ComplianceSettingsStateDisabled`

      - `Type Disabled`

        default: disabled

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	organizationComplianceSettings, err := client.Organization.ComplianceSettings.Get(context.TODO())
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", organizationComplianceSettings.State)
}
```

##### Response (200)

```json
{
  "state": {
    "type": "enabled"
  },
  "type": "compliance_settings"
}
```

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	organizationComplianceSettings, err := client.Organization.ComplianceSettings.Get(context.TODO())
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", organizationComplianceSettings.State)
}
```

### Update Compliance Settings

`client.Organization.ComplianceSettings.Update(ctx, body) (*OrganizationComplianceSettings, error)`

**POST** `/v1/organizations/compliance_settings`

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

#### Parameters

- `body OrganizationComplianceSettingUpdateParams`

  - `State ComplianceSettingsStateParamUnion`

    Desired state. Accepts the string shorthand "enabled" or "disabled" in place of the object form; the response always returns the canonical object form.

#### Returns

- `type OrganizationComplianceSettings`

  - `Type ComplianceSettings`

    default: compliance_settings

  - `State ComplianceSettingsStateUnion`

    Whether the Compliance API is enabled for this organization.

    - `type ComplianceSettingsStateEnabled`

      - `Type Enabled`

        default: enabled

    - `type ComplianceSettingsStateDisabled`

      - `Type Disabled`

        default: disabled

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeComplianceAPIInUse` (HTTP status 400, error code `compliance_api_in_use`)

  The Compliance API can't be disabled because the organization has a feature that requires it. The error message says which feature. For help, contact Anthropic support.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	organizationComplianceSettings, err := client.Organization.ComplianceSettings.Update(context.TODO(), anthropic.OrganizationComplianceSettingUpdateParams{
		State: anthropic.ComplianceSettingsStateParamUnion{
			OfEnabled: &anthropic.ComplianceSettingsStateEnabledParam{},
		},
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", organizationComplianceSettings.State)
}
```

##### Response (200)

```json
{
  "state": {
    "type": "enabled"
  },
  "type": "compliance_settings"
}
```

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	organizationComplianceSettings, err := client.Organization.ComplianceSettings.Update(context.TODO(), anthropic.OrganizationComplianceSettingUpdateParams{
		State: anthropic.ComplianceSettingsStateParamUnion{
			OfEnabled: &anthropic.ComplianceSettingsStateEnabledParam{},
		},
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", organizationComplianceSettings.State)
}
```

## Organization › Analytics › Summaries

### Get Activity Summaries

`client.Organization.Analytics.Summaries.List(ctx, query) (*PageCursor[AnalyticsSingleDayActivitySummary], error)`

**GET** `/v1/organizations/analytics/summaries`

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

#### Parameters

- `query OrganizationAnalyticsSummaryListParams`

  - `StartingDate Time` (query parameter)

    UTC date in YYYY-MM-DD format. Start of the date range (inclusive). Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01.

    format: date

  - `EndingDate param.Opt[Time] Optional` (query parameter)

    UTC date in YYYY-MM-DD format. End of the date range (exclusive). Data is typically available with a 1-day lag, so this can be at most today — which is also the default when omitted, making the last entry cover the most recent available day. Data may be revised by a few percent over the following days. The range may span at most 366 days.

    format: date

  - `Filter []string Optional` (query parameter)

    Filters as `dimension:value`. Only `rbac_group_id` is supported (e.g. `filter[]=rbac_group_id:{id}`); repeat the param to OR across groups. Scopes the whole day series to members of the matching group(s), re-aggregated from member-level activity — org-wide seat/invite fields and the adoption rates derived from them are null on scoped rows. `rbac_group_id` accepts the tagged id (`rbac_group_...`, as emitted in responses and by the spend-limits API) or a bare group UUID, and matches users who held the group at any point during each UTC day (time-of-usage attribution). At most 100 entries.

    maxItems: 100

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of results per page (1-1000, default 100). The day series (at most 366 entries) is currently returned in full in a single page, so `limit` does not yet shorten it.

    minimum: 1, maximum: 1000

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page` field. `next_page` is currently always null, so there is never a cursor to send.

#### Returns

- `type AnalyticsSingleDayActivitySummary`

  Per-day entry in the /summaries response.

  - `AssignedSeatCount int64`

    Number of seats currently assigned to members. Null when the response is scoped to an RBAC group — seat assignment is org-wide and has no per-group analogue.

  - `CoworkDailyActiveUserCount int64`

    Number of users with Cowork activity on the requested day

  - `CoworkMonthlyActiveUserCount int64`

    Number of users with Cowork activity in the 30-day rolling window

  - `CoworkWeeklyActiveUserCount int64`

    Number of users with Cowork activity in the 7-day rolling window

  - `DailyActiveUserCount int64`

    Number of users with token consumption on the requested day

  - `DailyAdoptionRate float64`

    Percentage of assigned seats with activity on the requested day (`DAU / assigned_seat_count * 100`). Null when the response is scoped to an RBAC group.

  - `EndingAt Time`

    End of the aggregation period (exclusive), UTC midnight in RFC 3339 format (e.g. `2026-01-16T00:00:00Z`).

    format: date-time

  - `MonthlyActiveUserCount int64`

    Number of users with token consumption in the 30-day rolling window

  - `MonthlyAdoptionRate float64`

    Percentage of assigned seats with activity in the 30-day rolling window (`MAU / assigned_seat_count * 100`). Null when the response is scoped to an RBAC group.

  - `PendingInviteCount int64`

    Number of pending invitations to join the organization. Null when the response is scoped to an RBAC group.

  - `StartingAt Time`

    Start of the aggregation period (inclusive), UTC midnight in RFC 3339 format (e.g. `2026-01-15T00:00:00Z`).

    format: date-time

  - `WeeklyActiveUserCount int64`

    Number of users with token consumption in the 7-day rolling window

  - `WeeklyAdoptionRate float64`

    Percentage of assigned seats with activity in the 7-day rolling window (`WAU / assigned_seat_count * 100`). Null when the response is scoped to an RBAC group.

  - `ChatCoworkUnifiedDailyActiveUserCount int64 Optional`

    Number of users with activity in Chat and Cowork unified on the requested day. Omitted from the response where Chat and Cowork unified is not available.

  - `ChatCoworkUnifiedMonthlyActiveUserCount int64 Optional`

    Number of users with activity in Chat and Cowork unified in the 28-day rolling window (30 days when the request filters by `rbac_group_id`). Omitted from the response where Chat and Cowork unified is not available.

  - `ChatCoworkUnifiedWeeklyActiveUserCount int64 Optional`

    Number of users with activity in Chat and Cowork unified in the 7-day rolling window. Omitted from the response where Chat and Cowork unified is not available.

  - `ChatDailyActiveUserCount int64 Optional`

    Number of users with claude.ai (chat) activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

  - `ChatMonthlyActiveUserCount int64 Optional`

    Number of users with claude.ai (chat) activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

  - `ChatWeeklyActiveUserCount int64 Optional`

    Number of users with claude.ai (chat) activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

  - `ClaudeCodeDailyActiveUserCount int64 Optional`

    Number of users with Claude Code activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

  - `ClaudeCodeMonthlyActiveUserCount int64 Optional`

    Number of users with Claude Code activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

  - `ClaudeCodeWeeklyActiveUserCount int64 Optional`

    Number of users with Claude Code activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

  - `ClaudeDesignDailyActiveUserCount int64 Optional`

    Number of users with Claude Design activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

  - `ClaudeDesignMonthlyActiveUserCount int64 Optional`

    Number of users with Claude Design activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

  - `ClaudeDesignWeeklyActiveUserCount int64 Optional`

    Number of users with Claude Design activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

  - `ClaudeTagDailyActiveUserCount int64 Optional`

    Number of Slack users active in Claude Tag on the requested day. Counts distinct Slack users, including users who have not linked a Claude account, so it can exceed `daily_active_user_count` and `assigned_seat_count`. Null on a day with no measured value, when Claude Tag data cannot be read for the request, and when the response is scoped to an RBAC group, because an unlinked user belongs to no group. Omitted from the response on deployments that do not offer Claude Tag reporting.

  - `ClaudeTagMonthlyActiveUserCount int64 Optional`

    Number of Slack users active in Claude Tag in the 28-day rolling window. Counts distinct Slack users, including users who have not linked a Claude account, so it can exceed `daily_active_user_count` and `assigned_seat_count`. Null on a day with no measured value, when Claude Tag data cannot be read for the request, and when the response is scoped to an RBAC group, because an unlinked user belongs to no group. Omitted from the response on deployments that do not offer Claude Tag reporting.

  - `ClaudeTagWeeklyActiveUserCount int64 Optional`

    Number of Slack users active in Claude Tag in the 7-day rolling window. Counts distinct Slack users, including users who have not linked a Claude account, so it can exceed `daily_active_user_count` and `assigned_seat_count`. Null on a day with no measured value, when Claude Tag data cannot be read for the request, and when the response is scoped to an RBAC group, because an unlinked user belongs to no group. Omitted from the response on deployments that do not offer Claude Tag reporting.

  - `OfficeAgentDailyActiveUserCount int64 Optional`

    Number of users with Claude in Office activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

  - `OfficeAgentMonthlyActiveUserCount int64 Optional`

    Number of users with Claude in Office activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

  - `OfficeAgentWeeklyActiveUserCount int64 Optional`

    Number of users with Claude in Office activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

  - `ScienceDailyActiveUserCount int64 Optional`

    Number of users with Claude Science activity on the requested day. Omitted from the response while the per-product breakdown is not enabled for this organization.

  - `ScienceEntitledUserCount int64 Optional`

    Number of users with a Claude Science seat entitlement (per-seat RBAC) at the time of the daily snapshot. The funnel top; independent of the org-level Claude Science toggle. Null when the response is scoped to an RBAC group — entitlement is org-wide and has no per-group analogue. Omitted from the response while the per-product breakdown is not enabled for this organization.

  - `ScienceMonthlyActiveUserCount int64 Optional`

    Number of users with Claude Science activity in the 30-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

  - `ScienceWeeklyActiveUserCount int64 Optional`

    Number of users with Claude Science activity in the 7-day rolling window. Omitted from the response while the per-product breakdown is not enabled for this organization.

#### Example

```go
package main

import (
	"context"
	"fmt"
	"time"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Analytics.Summaries.List(context.TODO(), anthropic.OrganizationAnalyticsSummaryListParams{
		StartingDate: time.Now(),
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

## Organization › Analytics › Users

### List User Activity

`client.Organization.Analytics.Users.List(ctx, query) (*PageCursor[AnalyticsUserActivity], error)`

**GET** `/v1/organizations/analytics/users`

Get per-user activity for a given day, with cursor-based pagination.

Returns activity metrics for each user in the organization, sorted by email
address. Use `group_by[]` for per-RBAC-group aggregates, or `filter[]` to
scope results to specific members, groups, or a chat project. Available
to organizations on a Claude Enterprise plan. Requires an API key with
the `read:analytics` scope.

#### Parameters

- `query OrganizationAnalyticsUserListParams`

  - `Date param.Opt[Time] Optional` (query parameter)

    UTC date in YYYY-MM-DD format. The day to get user activity for. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01.

    format: date

  - `EndingDate param.Opt[Time] Optional` (query parameter)

    UTC date in YYYY-MM-DD format. End of the date range (exclusive); only valid with `starting_date`. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day), so this can be at most today — which is also the default when omitted, resolved once when the first page is served and reused for the rest of the pagination sequence. At most 366 days after `starting_date`.

    format: date

  - `Filter []string Optional` (query parameter)

    Filters as `dimension:value`, e.g. `filter[]=rbac_group_id:{id}`. Repeat the param for OR within a dimension and across dimensions for AND. Supported dimensions on this endpoint: `project_id`, `rbac_group_id`, `user_id`. Value forms: `project_id` takes a tagged project id (`claude_proj_...`); `rbac_group_id` takes the tagged id (`rbac_group_...`, as emitted in responses and by the spend-limits API) or a bare group UUID, and matches users who held the group at any point during each covered UTC day (time-of-usage attribution); `user_id` takes a tagged user id (`user_...`), as emitted in responses. An unsupported dimension returns 400. At most 100 entries. A `project_id` filter limits each member's row to their claude.ai chat activity in that project and cannot be combined with `group_by[]` or an `rbac_group_id` filter. On these rows, every count in `chat_cowork_unified_metrics.sessions` is 0, because sessions are not measured per project. On any day a member sent a chat message in Chat and Cowork unified, all of that member's project activity for the day is counted in `chat_cowork_unified_metrics.chat` instead of `chat_metrics`.

    maxItems: 100

  - `GroupBy []AnalyticsUserGroupBy Optional` (query parameter)

    Dimensions to break results out by (e.g. `group_by[]=rbac_group_id`). Supported on this endpoint: `rbac_group_id`. Rows are already per-member, so the one supported grouping aggregates them per RBAC group instead. Grouped rows carry the requested dimension values as additional fields and paginate like ungrouped responses via `next_page`; an unsupported dimension returns 400. `rbac_group_id` attributes a user to every group they held at any point during each covered UTC day, so grouped rows are not an exclusive partition and can sum above org-level totals. At most 100 entries.

    maxItems: 100

    - `const AnalyticsUserGroupByRBACGroupID AnalyticsUserGroupBy = "rbac_group_id"`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of results per page (1-1000, default 100).

    minimum: 1, maximum: 1000

  - `Order AnalyticsOrder Optional` (query parameter)

    Sort direction: `asc` or `desc`. Defaults to `asc` for the endpoint's sort column and to `desc` when `order_by` names a metric (a top-N ranking). Applies to `order_by`, or to the endpoint's default sort field when `order_by` is omitted.

  - `OrderBy param.Opt[string] Optional` (query parameter)

    Sort field. Supported on this endpoint: `email_address`, `chat_cowork_unified_metrics.chat.message_count`, `chat_cowork_unified_metrics.sessions.action_count`, `chat_cowork_unified_metrics.sessions.artifacts_created_count`, `chat_cowork_unified_metrics.sessions.file_edit_count`, `chat_cowork_unified_metrics.sessions.message_count`, `chat_metrics.distinct_skills_used_count`, `chat_metrics.message_count`, `claude_code_metrics.core_metrics.artifacts_created_count`, `claude_code_metrics.core_metrics.commit_count`, `claude_code_metrics.core_metrics.distinct_session_count`, `claude_code_metrics.core_metrics.lines_of_code.added_count`, `claude_code_metrics.core_metrics.lines_of_code.removed_count`, `claude_code_metrics.core_metrics.pull_request_count`, `cowork_metrics.action_count`, `cowork_metrics.artifacts_created_count`, `cowork_metrics.distinct_connectors_used_count`, `cowork_metrics.distinct_plugins_used_count`, `cowork_metrics.distinct_session_count`, `cowork_metrics.file_edit_count`, `cowork_metrics.message_count`, `design_metrics.distinct_projects_used_count`, `design_metrics.distinct_session_count`, `design_metrics.message_count`, `last_activity_date`, `office_metrics.excel.distinct_session_count`, `office_metrics.excel.message_count`, `office_metrics.outlook.distinct_session_count`, `office_metrics.outlook.message_count`, `office_metrics.powerpoint.distinct_session_count`, `office_metrics.powerpoint.message_count`, `office_metrics.word.distinct_session_count`, `office_metrics.word.message_count`, `web_search_count`. An unsupported value returns 400. The default is `email_address`. Sending it, or `order` without `order_by`, returns 400 if the request also has `group_by[]`. `last_activity_date` can be used only with `starting_date`. The `chat_cowork_unified_metrics` values can be used only where Chat and Cowork unified is available. With a `project_id` filter, the only metrics supported are `chat_metrics.message_count`, `chat_cowork_unified_metrics.chat.message_count`, and `last_activity_date`.

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page` field.

  - `StartingDate param.Opt[Time] Optional` (query parameter)

    UTC date in YYYY-MM-DD format. Start of a date range (inclusive). Enables rollup mode: one row per entity aggregated over the whole range — addable counters are summed across days, and a distinct count is never summed where summing could double-count (a field's range value is recomputed exactly over the window, approximate with typical error under 2%, null, or — for the creation-event counts, whose per-day values cannot overlap — a per-day sum that is itself exact; each field's own description says which). Use either `date` or `starting_date`, not both. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01.

    format: date

#### Returns

- `type AnalyticsUserActivity`

  Per-user activity data for a given day.

  - `ChatMetrics AnalyticsChatMetrics`

    Claude.ai activity metrics for a single user on a given day.

    - `ConnectorsUsedCount int64`

      Number of MCP connector invocations.

    - `DistinctArtifactsCreatedCount int64`

      Number of distinct artifacts created. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

    - `DistinctConnectorsUsedCount int64`

      Distinct claude.ai connectors this user used. Excludes calls whose connector could not be identified and all calls from organizations with zero data retention. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

    - `DistinctConversationCount int64`

      Number of distinct conversations the user participated in. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

    - `DistinctFilesUploadedCount int64`

      Number of distinct files linked to the user. This includes files they upload and images Claude's tools return while it works, but usually not files Claude delivers to them in Chat. An image or PDF uploaded to a chat while code execution and file creation is on often counts as two files. Long text pasted into Chat usually counts as one file. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

    - `DistinctProjectsCreatedCount int64`

      Number of distinct projects created. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

    - `DistinctProjectsUsedCount int64`

      Number of distinct projects used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

    - `DistinctSharedArtifactsViewedCount int64`

      Number of distinct shared artifacts the user viewed. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

    - `DistinctSkillsUsedCount int64`

      Number of distinct skills used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

    - `MessageCount int64`

      Number of messages sent

    - `SharedConversationsViewedCount int64`

      Number of times the user opened a shared conversation in a project

    - `ThinkingMessageCount int64`

      Number of messages that used extended thinking

  - `ClaudeAppsTaggedRequestCount int64`

    Number of the user's requests to Claude models that ran under a tag, across all products. A request in a project counts if the project has a tag. Any other request counts if its chat or session has one. A recent day's count can still grow. Null if tags aren't available to the organization, the date range is over 31 days, rows are grouped, the request filters by `rbac_group_id` or `project_id`, or the counts can't be read.

  - `ClaudeCodeMetrics AnalyticsClaudeCodeMetrics`

    Claude Code activity metrics for a single user on a given day.

    - `CoreMetrics AnalyticsCoreCodeMetrics`

      Core Claude Code activity metrics for a single user on a given day.

      - `ArtifactsCreatedCount int64`

        Number of artifacts created in Claude Code sessions: an artifact counts once, on the day a session first saves it. Counted from 2026-08-17; 0 on earlier days. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

      - `CommitCount int64`

        Number of commits made via Claude Code

      - `DistinctSessionCount int64`

        Number of distinct Claude Code sessions. On aggregated rows and in date-range mode: summed per-day distinct counts. A session essentially never spans a UTC day, so the sum is in practice the true distinct count.

      - `LinesOfCode AnalyticsLinesOfCode`

        Lines of code added and removed via Claude Code.

        - `AddedCount int64`

          Lines of code added

        - `RemovedCount int64`

          Lines of code removed

      - `PullRequestCount int64`

        Number of pull requests created via Claude Code

    - `ToolActions AnalyticsToolActions`

      Per-tool accepted/rejected counts for Claude Code file modification tools.

      - `EditTool AnalyticsToolActionCounts`

        Accepted/rejected counts for a single Claude Code tool type.

        - `AcceptedCount int64`

          Number of tool proposals accepted

        - `RejectedCount int64`

          Number of tool proposals rejected

      - `MultiEditTool AnalyticsToolActionCounts`

        Accepted/rejected counts for a single Claude Code tool type.

      - `NotebookEditTool AnalyticsToolActionCounts`

        Accepted/rejected counts for a single Claude Code tool type.

      - `WriteTool AnalyticsToolActionCounts`

        Accepted/rejected counts for a single Claude Code tool type.

  - `ConnectorFileDownloadCount int64`

    Number of completed connector file downloads by the user, into any product. File content that a connector takes or returns inside a tool call does not count, which leaves out the Google Drive, Gmail and Microsoft 365 connectors. A transfer on a day when the user had no other activity is not reported. Null if the organization has a customer-managed encryption key, on a row filtered by project, when no covered day was measured, and when the value cannot be read for the request. Counted from 2026-12-14; a date range that starts earlier covers only the days since.

  - `ConnectorFileUploadCount int64`

    Number of completed connector file uploads by the user, from any product. File content that a connector takes or returns inside a tool call does not count, which leaves out the Google Drive, Gmail and Microsoft 365 connectors. A transfer on a day when the user had no other activity is not reported. Null if the organization has a customer-managed encryption key, on a row filtered by project, when no covered day was measured, and when the value cannot be read for the request. Counted from 2026-12-14; a date range that starts earlier covers only the days since.

  - `CoworkMetrics AnalyticsCoworkMetrics`

    Cowork activity metrics for a single user on a given day.

    - `ActionCount int64`

      Number of tool actions completed in Cowork sessions

    - `ArtifactsCreatedCount int64`

      Number of artifacts created in Cowork sessions: an artifact counts once, on the day a session first saves it. Counted from 2026-08-17; 0 on earlier days. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

    - `ConnectorsUsedCount int64`

      Total number of connector invocations in Cowork sessions

    - `DispatchTurnCount int64`

      Number of Dispatch (background agent) turns completed

    - `DistinctConnectorsUsedCount int64`

      Number of distinct connectors used in Cowork sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

    - `DistinctPluginsUsedCount int64`

      Number of distinct plugins used in Cowork sessions. Null while Cowork plugin-use metrics are not enabled for this organization. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

    - `DistinctSessionCount int64`

      Number of distinct Cowork sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

    - `DistinctSkillsUsedCount int64`

      Number of distinct skills used in Cowork sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

    - `EditToolCount int64`

      Number of successful Edit tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization.

    - `FileEditCount int64`

      Number of successful file-edit tool calls (Edit, MultiEdit, Write, NotebookEdit) in Cowork sessions. Null, never 0, while the file-edit metrics are not enabled for this organization.

    - `MessageCount int64`

      Number of messages sent in Cowork sessions

    - `MultiEditToolCount int64`

      Number of successful MultiEdit tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization.

    - `NotebookEditToolCount int64`

      Number of successful NotebookEdit tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization.

    - `PluginsUsedCount int64`

      Total number of plugin invocations in Cowork sessions. Null while Cowork plugin-use metrics are not enabled for this organization.

    - `SessionsWithFileEditsCount int64`

      Number of distinct Cowork sessions with at least one successful file-edit tool call. Null while the file-edit metrics are not enabled for this organization. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

    - `SkillsUsedCount int64`

      Total number of skill invocations in Cowork sessions

    - `WriteToolCount int64`

      Number of successful Write tool calls in Cowork sessions. Null while the file-edit metrics are not enabled for this organization.

  - `DesignMetrics AnalyticsDesignMetrics`

    Claude Design activity metrics for a single user on a given day.

    - `DistinctProjectsCreatedCount int64`

      Number of distinct Claude Design projects created. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

    - `DistinctProjectsUsedCount int64`

      Number of distinct Claude Design projects the user worked in. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

    - `DistinctSessionCount int64`

      Number of distinct Claude Design sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

    - `MessageCount int64`

      Number of messages sent in Claude Design sessions

  - `DistinctUserCount int64`

    Number of distinct active users represented by this row. Only set for grouped rollups (`group_by[]`); null for per-user rows. In date-range mode, recomputed as an exact distinct count of the group's active members over the requested window, never a sum of per-day values.

  - `OfficeMetrics AnalyticsOfficeMetrics`

    Office Agent activity metrics for a single user on a given day, broken out by Office product.

    - `Excel AnalyticsOfficeProductMetrics`

      Office Agent activity metrics for a single user on a given day within one Office product.

      - `ConnectorsUsedCount int64`

        Number of MCP connector invocations

      - `DistinctConnectorsUsedCount int64`

        Number of distinct MCP connectors used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

      - `DistinctSessionCount int64`

        Number of distinct Office Agent sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

      - `DistinctSkillsUsedCount int64`

        Number of distinct skills used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

      - `MessageCount int64`

        Number of messages sent

      - `SkillsUsedCount int64`

        Number of skill invocations

    - `Outlook AnalyticsOfficeProductMetrics`

      Office Agent activity metrics for a single user on a given day within one Office product.

    - `Powerpoint AnalyticsOfficeProductMetrics`

      Office Agent activity metrics for a single user on a given day within one Office product.

    - `Word AnalyticsOfficeProductMetrics`

      Office Agent activity metrics for a single user on a given day within one Office product.

  - `ScienceMetrics AnalyticsScienceMetrics`

    Claude Science activity metrics for a single user on a given day.

    - `DelegationCount int64`

      Number of delegations (handoffs to a specialized agent) in Claude Science sessions

    - `DistinctSessionCount int64`

      Number of distinct Claude Science sessions. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

    - `MessageCount int64`

      Number of messages sent in Claude Science sessions

    - `RemoteComputeJobCount int64`

      Number of remote compute jobs launched from Claude Science sessions

    - `SkillsUsedCount int64`

      Total number of skill invocations in Claude Science sessions

  - `User AnalyticsUser`

    The user this row describes. Null on rows aggregated across users.

    - `Type User`

      Object type. Always `user`.

      default: user

    - `ID string`

      Tagged user identifier (e.g. `user_...`)

    - `EmailAddress string`

      Email address of the user

  - `WebSearchCount int64`

    Number of web searches performed

  - `ChatCoworkUnifiedMetrics AnalyticsChatCoworkUnifiedMetrics Optional`

    Activity recorded while the member had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on, split into `chat` (chat activity) and `sessions` (Cowork activity). Omitted from the response where Chat and Cowork unified is not available.

    - `Chat AnalyticsChatCoworkUnifiedChatMetrics`

      Chat activity recorded while members had Chat and Cowork unified turned
      on.

      - `ConnectorsUsedCount int64`

        Same measure as `chat_metrics.connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

      - `DistinctArtifactsCreatedCount int64`

        Same measure as `chat_metrics.distinct_artifacts_created_count`, for activity recorded while members had Chat and Cowork unified turned on. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

      - `DistinctConnectorsUsedCount int64`

        Same measure as `chat_metrics.distinct_connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

      - `DistinctConversationCount int64`

        Number of distinct chat conversations the user participated in while they had Chat and Cowork unified turned on. A chat can be left out on a day when all its messages count in `sessions.message_count`. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

      - `DistinctFilesUploadedCount int64`

        Number of distinct files linked to the user while they had Chat and Cowork unified turned on, such as files they upload and images Claude's tools return while it works. Unlike `chat_metrics.distinct_files_uploaded_count`, it often includes files Claude delivers to them in Chat. Long text pasted into Chat usually counts as one file. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

      - `DistinctProjectsCreatedCount int64`

        Same measure as `chat_metrics.distinct_projects_created_count`, for activity recorded while members had Chat and Cowork unified turned on. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

      - `DistinctProjectsUsedCount int64`

        Same measure as `chat_metrics.distinct_projects_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

      - `DistinctSharedArtifactsViewedCount int64`

        Always null: shared-artifact views are not currently measured.

      - `DistinctSkillsUsedCount int64`

        Same measure as `chat_metrics.distinct_skills_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

      - `MessageCount int64`

        Number of chat messages sent while members had Chat and Cowork unified
        turned on. A chat can start counting as a Cowork session, for example when
        Claude runs code or edits a file in it. Later messages in that chat can then
        count in `sessions.message_count` instead of here. So don't compare this
        count directly with `chat_metrics.message_count`.

      - `SharedConversationsViewedCount int64`

        Same measure as `chat_metrics.shared_conversations_viewed_count`, for activity recorded while members had Chat and Cowork unified turned on.

      - `ThinkingMessageCount int64`

        Number of chat messages that used extended thinking while members had
        Chat and Cowork unified turned on. It leaves out messages that count in
        `sessions.message_count`, and `sessions` has no thinking count.

    - `Sessions AnalyticsChatCoworkUnifiedSessionsMetrics`

      Cowork session activity recorded while members had Chat and Cowork
      unified turned on.

      - `ActionCount int64`

        Same measure as `cowork_metrics.action_count`, for activity recorded while members had Chat and Cowork unified turned on.

      - `ArtifactsCreatedCount int64`

        Same measure as `cowork_metrics.artifacts_created_count`, for activity recorded while members had Chat and Cowork unified turned on. Exact in date-range mode: a creation belongs to exactly one day, so the per-day counts never overlap and their sum over the window is the exact count of distinct creations in it.

      - `ConnectorsUsedCount int64`

        Same measure as `cowork_metrics.connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

      - `DispatchTurnCount int64`

        Same measure as `cowork_metrics.dispatch_turn_count`, for activity recorded while members had Chat and Cowork unified turned on.

      - `DistinctConnectorsUsedCount int64`

        Same measure as `cowork_metrics.distinct_connectors_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

      - `DistinctPluginsUsedCount int64`

        Same measure as `cowork_metrics.distinct_plugins_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

      - `DistinctSessionCount int64`

        Same measure as `cowork_metrics.distinct_session_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

      - `DistinctSkillsUsedCount int64`

        Same measure as `cowork_metrics.distinct_skills_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

      - `EditToolCount int64`

        Same measure as `cowork_metrics.edit_tool_count`, for activity recorded while members had Chat and Cowork unified turned on.

      - `FileEditCount int64`

        Same measure as `cowork_metrics.file_edit_count`, for activity recorded while members had Chat and Cowork unified turned on.

      - `MessageCount int64`

        Same measure as `cowork_metrics.message_count`, for activity recorded while members had Chat and Cowork unified turned on.

      - `MultiEditToolCount int64`

        Same measure as `cowork_metrics.multi_edit_tool_count`, for activity recorded while members had Chat and Cowork unified turned on. Claude no longer has a multi-edit tool, so expect 0 when not null; each edit is now a separate Edit tool call, counted in `edit_tool_count` and `file_edit_count`.

      - `NotebookEditToolCount int64`

        Same measure as `cowork_metrics.notebook_edit_tool_count`, for activity recorded while members had Chat and Cowork unified turned on.

      - `PluginsUsedCount int64`

        Same measure as `cowork_metrics.plugins_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

      - `SessionsWithFileEditsCount int64`

        Same measure as `cowork_metrics.sessions_with_file_edits_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

      - `SkillsUsedCount int64`

        Same measure as `cowork_metrics.skills_used_count`, for activity recorded while members had Chat and Cowork unified turned on.

      - `WriteToolCount int64`

        Same measure as `cowork_metrics.write_tool_count`, for activity recorded while members had Chat and Cowork unified turned on.

  - `ClaudeTagMetrics AnalyticsClaudeTagMetrics Optional`

    Claude Tag activity in Slack by a user who has linked a Claude account. Activity by Slack users who have not linked an account appears only in the `/summaries` Claude Tag counts, so these rows do not add up to those counts. Omitted from the response on deployments that do not offer Claude Tag reporting.

    - `ActiveDayCount int64`

      1 on a day the user was active in Claude Tag in Slack, otherwise 0. Summed over the window in date-range mode, so it is the number of active days; on grouped rows, the total of each member's active days. Null when Claude Tag data cannot be read for the request. Otherwise, 0 on a row filtered by project, and null on any other row when no covered day was measured.

    - `ActiveMessageCount int64`

      Number of the user's Slack messages that made them active: @-mentions, direct messages, group direct message asks, and thread posts Claude answered. Other messages are not counted. Null when Claude Tag data cannot be read for the request. Otherwise, 0 on a row filtered by project, and null on any other row when no covered day was measured.

  - `LastActivityDate Time Optional`

    Most recent UTC day (YYYY-MM-DD) on which the user had any counted activity, within the requested window: equal to the requested `date` in single-day mode, and to the latest active day from `starting_date` (inclusive) to `ending_date` (exclusive) in date-range rollup mode — never a day earlier than the window start. On filtered requests (`filter[]`) only days matching the filter count: with `filter[]=rbac_group_id:{id}` it is the last day the user was active while a member of that group, consistent with the row's other metrics. On grouped (`group_by[]`) rows it is the latest day any member of the group was active (the requested `date` in single-day mode). Omitted from the response while last-activity reporting is not enabled for this organization.

    format: date

  - `RBACGroupID string Optional`

    Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

  - `RBACGroupName string Optional`

    Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Analytics.Users.List(context.TODO(), anthropic.OrganizationAnalyticsUserListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

## Organization › Analytics › Apps › Chat › Projects

### Get Chat Project Usage

`client.Organization.Analytics.Apps.Chat.Projects.List(ctx, query) (*PageCursor[AnalyticsProjectActivity], error)`

**GET** `/v1/organizations/analytics/apps/chat/projects`

Get per-project activity for a given day, with cursor-based pagination.

Returns activity metrics for each project in the organization, sorted by
project ID. Use `group_by[]` to break projects out per member or per RBAC
group, and `filter[]` to scope results; the parameter descriptions list the
supported dimensions. Available to organizations on a Claude Enterprise
plan. Requires an API key with the `read:analytics` scope.

#### Parameters

- `query OrganizationAnalyticsAppChatProjectListParams`

  - `Date param.Opt[Time] Optional` (query parameter)

    UTC date in YYYY-MM-DD format. The day to get project activity for. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01.

    format: date

  - `EndingDate param.Opt[Time] Optional` (query parameter)

    UTC date in YYYY-MM-DD format. End of the date range (exclusive); only valid with `starting_date`. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day), so this can be at most today — which is also the default when omitted, resolved once when the first page is served and reused for the rest of the pagination sequence. At most 366 days after `starting_date`.

    format: date

  - `Filter []string Optional` (query parameter)

    Filters as `dimension:value`, e.g. `filter[]=rbac_group_id:{id}`. Repeat the param for OR within a dimension and across dimensions for AND. Supported dimensions on this endpoint: `project_id`, `rbac_group_id`, `user_id`. Value forms: `project_id` takes a tagged project id (`claude_proj_...`); `rbac_group_id` takes the tagged id (`rbac_group_...`, as emitted in responses and by the spend-limits API) or a bare group UUID, and matches users who held the group at any point during each covered UTC day (time-of-usage attribution); `user_id` takes a tagged user id (`user_...`), as emitted in responses. An unsupported dimension returns 400. At most 100 entries.

    maxItems: 100

  - `GroupBy []AnalyticsProjectGroupBy Optional` (query parameter)

    Dimensions to break results out by (e.g. `group_by[]=user_id`). Supported on this endpoint: `rbac_group_id`, `user_id`. Grouped rows carry the requested dimension values as additional fields and paginate like ungrouped responses via `next_page`; an unsupported dimension returns 400. `rbac_group_id` attributes a user to every group they held at any point during each covered UTC day, so grouped rows are not an exclusive partition and can sum above org-level totals. At most 100 entries.

    maxItems: 100

    - `const AnalyticsProjectGroupByRBACGroupID AnalyticsProjectGroupBy = "rbac_group_id"`

    - `const AnalyticsProjectGroupByUserID AnalyticsProjectGroupBy = "user_id"`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of results per page (1-1000, default 100).

    minimum: 1, maximum: 1000

  - `Order AnalyticsOrder Optional` (query parameter)

    Sort direction: `asc` or `desc`. Defaults to `asc` for the endpoint's sort column and to `desc` when `order_by` names a metric (a top-N ranking). Applies to `order_by`, or to the endpoint's default sort field when `order_by` is omitted.

  - `OrderBy param.Opt[string] Optional` (query parameter)

    Sort field. Supported on this endpoint: `project_id`. An unsupported value returns 400. The default is `project_id`. Sending it, or `order` without `order_by`, returns 400 if the request also has `group_by[]` or a filter on `rbac_group_id` or `user_id`.

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page` field.

  - `StartingDate param.Opt[Time] Optional` (query parameter)

    UTC date in YYYY-MM-DD format. Start of a date range (inclusive). Enables rollup mode: one row per entity aggregated over the whole range — addable counters are summed across days, and a distinct count is never summed where summing could double-count (a field's range value is recomputed exactly over the window, approximate with typical error under 2%, null, or — for the creation-event counts, whose per-day values cannot overlap — a per-day sum that is itself exact; each field's own description says which). Use either `date` or `starting_date`, not both. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01.

    format: date

#### Returns

- `type AnalyticsProjectActivity`

  Per-project activity data for a given day.

  - `CreatedAt Time`

    Project creation timestamp in RFC 3339 format. Null if the project was deleted before attribution was recorded.

    format: date-time

  - `CreatedBy AnalyticsUser`

    User who created the project. Null if the project was deleted before attribution was recorded, or if the creator's account no longer exists.

    - `Type User`

      Object type. Always `user`.

      default: user

    - `ID string`

      Tagged user identifier (e.g. `user_...`)

    - `EmailAddress string`

      Email address of the user

  - `DistinctConversationCount int64`

    Number of distinct conversations in the project. Null on aggregated rows where a distinct count cannot be computed.

  - `DistinctUserCount int64`

    Number of distinct users who used the project on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window, never a sum of per-day values.

  - `MessageCount int64`

    Number of messages sent in the project on the requested day

  - `ProjectID string`

    Tagged project identifier (e.g. `claude_proj_...`)

  - `ProjectName string`

    Name of the project

  - `RBACGroupID string Optional`

    Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

  - `RBACGroupName string Optional`

    Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

  - `UserID string Optional`

    Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Analytics.Apps.Chat.Projects.List(context.TODO(), anthropic.OrganizationAnalyticsAppChatProjectListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

## Organization › Analytics › Connectors

### Get Connector Usage

`client.Organization.Analytics.Connectors.List(ctx, query) (*PageCursor[AnalyticsConnectorActivity], error)`

**GET** `/v1/organizations/analytics/connectors`

Get per-connector usage for a given day, with cursor-based pagination.

Returns connector usage metrics for the organization, sorted by connector
name. Connector names are normalized from their various sources — for
example, "Atlassian MCP server" and "mcp-atlassian" both appear as
"atlassian". Use `group_by[]` to break usage out per member, per RBAC
group, or per product surface, and `filter[]` to scope results; the
parameter descriptions list the supported dimensions. Available to
organizations on a Claude Enterprise plan. Requires an API key with the
`read:analytics` scope.

#### Parameters

- `query OrganizationAnalyticsConnectorListParams`

  - `Date param.Opt[Time] Optional` (query parameter)

    UTC date in YYYY-MM-DD format. The day to get connector usage for. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01.

    format: date

  - `EndingDate param.Opt[Time] Optional` (query parameter)

    UTC date in YYYY-MM-DD format. End of the date range (exclusive); only valid with `starting_date`. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day), so this can be at most today — which is also the default when omitted, resolved once when the first page is served and reused for the rest of the pagination sequence. At most 366 days after `starting_date`.

    format: date

  - `Filter []string Optional` (query parameter)

    Filters as `dimension:value`, e.g. `filter[]=rbac_group_id:{id}`. Repeat the param for OR within a dimension and across dimensions for AND. Supported dimensions on this endpoint: `connector_name`, `product`, `rbac_group_id`, `user_id`. Value forms: `connector_name` matches case-insensitively, a display name such as 'GitHub MCP' also matches its normalized stored form ('github'), and for rows whose `connector_name` is an opaque connector id the connector's display name (`connector_display_name`) also matches; `product` is one of `chat_cowork_unified`, `chat`, `claude_code`, `cowork`, or `office_agent`; `rbac_group_id` takes the tagged id (`rbac_group_...`, as emitted in responses and by the spend-limits API) or a bare group UUID, and matches users who held the group at any point during each covered UTC day (time-of-usage attribution); `user_id` takes a tagged user id (`user_...`), as emitted in responses. An unsupported dimension returns 400. At most 100 entries. `chat_cowork_unified` is accepted as a `product` value only where Chat and Cowork unified is available.

    maxItems: 100

  - `GroupBy []AnalyticsConnectorGroupBy Optional` (query parameter)

    Dimensions to break results out by (e.g. `group_by[]=user_id`). Supported on this endpoint: `product`, `rbac_group_id`, `user_id`. Grouped rows carry the requested dimension values as additional fields and paginate like ungrouped responses via `next_page`; an unsupported dimension returns 400. `rbac_group_id` attributes a user to every group they held at any point during each covered UTC day, so grouped rows are not an exclusive partition and can sum above org-level totals. At most 100 entries.

    maxItems: 100

    - `const AnalyticsConnectorGroupByProduct AnalyticsConnectorGroupBy = "product"`

    - `const AnalyticsConnectorGroupByRBACGroupID AnalyticsConnectorGroupBy = "rbac_group_id"`

    - `const AnalyticsConnectorGroupByUserID AnalyticsConnectorGroupBy = "user_id"`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of results per page (1-1000, default 100).

    minimum: 1, maximum: 1000

  - `Order AnalyticsOrder Optional` (query parameter)

    Sort direction: `asc` or `desc`. Defaults to `asc` for the endpoint's sort column and to `desc` when `order_by` names a metric (a top-N ranking). Applies to `order_by`, or to the endpoint's default sort field when `order_by` is omitted.

  - `OrderBy param.Opt[string] Optional` (query parameter)

    Sort field. Supported on this endpoint: `connector_name`, `distinct_user_count`, `read_call_count`, `unclassified_call_count`, `write_call_count`. An unsupported value returns 400. The default is `connector_name`. Sending it, or `order` without `order_by`, returns 400 if the request also has `group_by[]` or a filter on `product`, `rbac_group_id`, or `user_id`. `read_call_count`, `write_call_count`, and `unclassified_call_count` return 400 when the requested dates include a day before 2026-05-29.

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page` field.

  - `StartingDate param.Opt[Time] Optional` (query parameter)

    UTC date in YYYY-MM-DD format. Start of a date range (inclusive). Enables rollup mode: one row per entity aggregated over the whole range — addable counters are summed across days, and a distinct count is never summed where summing could double-count (a field's range value is recomputed exactly over the window, approximate with typical error under 2%, null, or — for the creation-event counts, whose per-day values cannot overlap — a per-day sum that is itself exact; each field's own description says which). Use either `date` or `starting_date`, not both. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01.

    format: date

#### Returns

- `type AnalyticsConnectorActivity`

  Per-connector activity data for a given day.

  - `ChatMetrics AnalyticsConnectorChatMetrics`

    Claude.ai activity metrics for a single connector on a given day.

    - `DistinctConversationConnectorUsedCount int64`

      Number of distinct conversations in which the connector was used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

  - `ClaudeCodeMetrics AnalyticsConnectorClaudeCodeMetrics`

    Claude Code activity metrics for a single connector on a given day.

    - `DistinctSessionConnectorUsedCount int64`

      Number of distinct Claude Code sessions in which the connector was used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

  - `ConnectorDisplayName string`

    Human-readable display name for rows whose `connector_name` is an opaque connector id rather than a readable name, resolved at request time from the organization's connectors (including connectors that have since been removed). `connector_name` remains the row's stable key for sorting and pagination, and `filter[]=connector_name:{value}` also matches these rows by display name. Display names are not unique, and the same connector's claude.ai usage can appear under a separate row with a readable `connector_name`. Null when `connector_name` is already a readable name, when the id cannot be resolved to one of the organization's connectors, or when display-name resolution is not enabled for this organization.

  - `ConnectorName string`

    Name of the connector. Some rows carry an opaque connector id here instead of a readable name; `connector_display_name` holds the resolved name for those rows.

  - `CoworkMetrics AnalyticsConnectorCoworkMetrics`

    Cowork activity metrics for a single connector on a given day.

    - `DistinctSessionConnectorUsedCount int64`

      Number of distinct Cowork sessions in which the connector was used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

  - `DistinctUserCount int64`

    Number of distinct users who used the connector on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window, never a sum of per-day values.

  - `IndividualAuthDistinctUserCount int64`

    Number of distinct users whose use of this connector on the requested day ran on their own individual credential, connected through their own consent flow. Companion bucket to `managed_auth_distinct_user_count`, which carries the measurement, attribution, and null rules. Users whose requests used no stored credential count in neither bucket.

  - `ManagedAuthDistinctUserCount int64`

    Number of distinct users whose use of this connector on the requested day ran on Enterprise Managed Auth (an organization-managed credential provisioned through the organization's identity provider), read from the token record each request used. Null, never 0, when managed-auth reporting is not enabled for the organization, the value cannot be attributed to the row, no credentialed requests and no managed-token mint events (a managed credential being provisioned for a user's use of the connector) were observed that day, or the day predates 2026-07-01, the first day the backing data exists (forward-only data, no backfill). When credentialed requests or mint events were observed and attributed, both managed-auth fields populate, reporting 0 for a bucket with no users; the two counts are independent, not a partition — a user whose requests that day used both kinds of credential counts in both. Mint events carry user but not surface attribution, so they count as observed auth activity on `user_id` and `rbac_group_id` cuts — attributed to the user the credential was provisioned for — but never on a cut that references `product` (group or filter). Date-range rollup mode (`starting_date`/`ending_date`) computes both fields exactly over the window — distinct users with at least one qualifying day — when the whole window starts on or after 2026-07-01, with the null-versus-0 and mint-event rules applying with the window in place of the day; a range starting earlier reports every managed-auth field as null, never a partial-window value.

  - `OfficeMetrics AnalyticsConnectorOfficeMetrics`

    Office Agent activity metrics for a single connector on a given day, broken out by Office product.

    - `Excel AnalyticsConnectorOfficeProductMetrics`

      Office Agent activity metrics for a single connector on a given day within one Office product.

      - `DistinctSessionConnectorUsedCount int64`

        Number of distinct Office Agent sessions in which the connector was used. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

    - `Outlook AnalyticsConnectorOfficeProductMetrics`

      Office Agent activity metrics for a single connector on a given day within one Office product.

    - `Powerpoint AnalyticsConnectorOfficeProductMetrics`

      Office Agent activity metrics for a single connector on a given day within one Office product.

    - `Word AnalyticsConnectorOfficeProductMetrics`

      Office Agent activity metrics for a single connector on a given day within one Office product.

  - `ReadCallCount int64`

    Number of connector tool calls on the requested day whose trusted read-only annotation marked them read-only. Call count, not distinct users. Every call recorded on a classified surface lands in exactly one of `read_call_count`, `write_call_count`, or `unclassified_call_count`, so the three sum to the day's classified calls. Classification is forward-only per surface: claude.ai from 2026-06-01, Claude Code from 2026-05-30, Claude in Office from 2026-05-29, Cowork from 2026-06-02 (Cowork clients predating annotation forwarding land in `unclassified_call_count`). Null, never 0, when the value cannot be stated: the read/write split is not enabled for this organization, or the day predates 2026-05-29. For a date-range total, sum the per-day values, but treat a window that extends before 2026-05-29 as null rather than summing only its covered days — date-range rollup mode (`starting_date`/`ending_date`) applies both rules server-side.

  - `UnclassifiedCallCount int64`

    Number of connector tool calls on the requested day with no trusted read-only annotation — the annotation is optional in the MCP spec and is discarded when connector access controls are active, so unclassified calls are common. This field shows how much of the day's classified activity the read/write split actually covers. Call count, not distinct users. One of the three call-classification buckets; see `read_call_count` for the per-surface data-start dates, null conditions, and date-range guidance.

  - `WriteCallCount int64`

    Number of connector tool calls on the requested day whose trusted read-only annotation marked them not read-only. Call count, not distinct users. One of the three call-classification buckets; see `read_call_count` for the per-surface data-start dates, null conditions, and date-range guidance.

  - `ChatCoworkUnifiedMetrics AnalyticsConnectorChatCoworkUnifiedMetrics Optional`

    Connector use recorded while members had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on, split into chat conversations and Cowork sessions. A count is null in date-range mode where it cannot be computed. Omitted from the response where Chat and Cowork unified is not available.

    - `Chat AnalyticsConnectorChatCoworkUnifiedChatMetrics`

      A connector's use in chat conversations recorded while members had
      Chat and Cowork unified turned on.

      - `DistinctConversationConnectorUsedCount int64`

        Same measure as `chat_metrics.distinct_conversation_connector_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

    - `Sessions AnalyticsConnectorChatCoworkUnifiedSessionsMetrics`

      A connector's use in Cowork sessions recorded while members had
      Chat and Cowork unified turned on.

      - `DistinctSessionConnectorUsedCount int64`

        Same measure as `cowork_metrics.distinct_session_connector_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

  - `Product string Optional`

    Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`.

  - `RBACGroupID string Optional`

    Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

  - `RBACGroupName string Optional`

    Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

  - `UserID string Optional`

    Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Analytics.Connectors.List(context.TODO(), anthropic.OrganizationAnalyticsConnectorListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

## Organization › Analytics › Plugins

### Get Plugin Usage

`client.Organization.Analytics.Plugins.List(ctx, query) (*PageCursor[AnalyticsPluginActivity], error)`

**GET** `/v1/organizations/analytics/plugins`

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

#### Parameters

- `query OrganizationAnalyticsPluginListParams`

  - `Date param.Opt[Time] Optional` (query parameter)

    UTC date in YYYY-MM-DD format. The day to get plugin usage for. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01.

    format: date

  - `EndingDate param.Opt[Time] Optional` (query parameter)

    UTC date in YYYY-MM-DD format. End of the date range (exclusive); only valid with `starting_date`. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day), so this can be at most today — which is also the default when omitted, resolved once when the first page is served and reused for the rest of the pagination sequence. At most 366 days after `starting_date`.

    format: date

  - `Filter []string Optional` (query parameter)

    Filters as `dimension:value`, e.g. `filter[]=rbac_group_id:{id}`. Repeat the param for OR within a dimension and across dimensions for AND. Supported dimensions on this endpoint: `plugin_name`, `product`, `rbac_group_id`, `user_id`. Value forms: `plugin_name` matches case-insensitively; `product` is `chat_cowork_unified`, `claude_code`, or `cowork` (the only surfaces with plugin attribution); `rbac_group_id` takes the tagged id (`rbac_group_...`, as emitted in responses and by the spend-limits API) or a bare group UUID, and matches users who held the group at any point during each covered UTC day (time-of-usage attribution); `user_id` takes a tagged user id (`user_...`), as emitted in responses. An unsupported dimension returns 400. At most 100 entries. `chat_cowork_unified` is accepted as a `product` value only where Chat and Cowork unified is available.

    maxItems: 100

  - `GroupBy []AnalyticsPluginGroupBy Optional` (query parameter)

    Dimensions to break results out by (e.g. `group_by[]=user_id`). Supported on this endpoint: `product`, `rbac_group_id`, `user_id`. On this endpoint `product` takes the values `chat_cowork_unified`, `claude_code`, or `cowork` only (the surfaces with plugin attribution). Grouped rows carry the requested dimension values as additional fields and paginate like ungrouped responses via `next_page`; an unsupported dimension returns 400. `rbac_group_id` attributes a user to every group they held at any point during each covered UTC day, so grouped rows are not an exclusive partition and can sum above org-level totals. At most 100 entries.

    maxItems: 100

    - `const AnalyticsPluginGroupByProduct AnalyticsPluginGroupBy = "product"`

    - `const AnalyticsPluginGroupByRBACGroupID AnalyticsPluginGroupBy = "rbac_group_id"`

    - `const AnalyticsPluginGroupByUserID AnalyticsPluginGroupBy = "user_id"`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of results per page (1-1000, default 100).

    minimum: 1, maximum: 1000

  - `Order AnalyticsOrder Optional` (query parameter)

    Sort direction: `asc` or `desc`. Defaults to `asc` for the endpoint's sort column and to `desc` when `order_by` names a metric (a top-N ranking). Applies to `order_by`, or to the endpoint's default sort field when `order_by` is omitted.

  - `OrderBy param.Opt[string] Optional` (query parameter)

    Sort field. Supported on this endpoint: `plugin_name`, `distinct_user_count`, `install_count`, `invocation_count`. An unsupported value returns 400. The default is `plugin_name`. Sending it, or `order` without `order_by`, returns 400 if the request also has `group_by[]` or a filter on `product`, `rbac_group_id`, or `user_id`.

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page` field.

  - `StartingDate param.Opt[Time] Optional` (query parameter)

    UTC date in YYYY-MM-DD format. Start of a date range (inclusive). Enables rollup mode: one row per entity aggregated over the whole range — addable counters are summed across days, and a distinct count is never summed where summing could double-count (a field's range value is recomputed exactly over the window, approximate with typical error under 2%, null, or — for the creation-event counts, whose per-day values cannot overlap — a per-day sum that is itself exact; each field's own description says which). Use either `date` or `starting_date`, not both. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01.

    format: date

#### Returns

- `type AnalyticsPluginActivity`

  Per-plugin install + invocation activity for a given day.

  With `group_by[]=user_id` / `rbac_group_id` / `product` (`cowork`,
  `claude_code` and `chat_cowork_unified` only on this endpoint) each row is
  one (plugin, user), (plugin, group), or (plugin, product) cut: the flat
  `user_id` / `rbac_group_id` / `product` keys carry the cut and the counts
  are scoped to it.

  - `ClaudeCodeMetrics AnalyticsPluginClaudeCodeMetrics`

    Claude Code activity metrics for a single plugin on a given day.

    - `DistinctSessionPluginUsedCount int64`

      Number of distinct Claude Code sessions in which the plugin was invoked. Null on aggregated rows where a distinct count cannot be computed.

  - `CoworkMetrics AnalyticsPluginCoworkMetrics`

    Cowork activity metrics for a single plugin on a given day.

    - `DistinctSessionPluginUsedCount int64`

      Number of distinct Cowork sessions in which the plugin was invoked. Null on aggregated rows where a distinct count cannot be computed.

  - `DistinctUserCount int64`

    Number of distinct users with recorded install or invocation activity for the plugin on the requested day (install-only users count), or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window, never a sum of per-day values.

  - `InstallCount int64`

    Number of distinct users who installed the plugin on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window, never a sum of per-day values.

  - `InvocationCount int64`

    Number of plugin invocations on the requested day

  - `OrganizationPluginID string`

    ID of the organization's own plugin, as the Plugins API returns it. Null for other plugins, and if the ID isn't known. A future API version will return it as `plugin_id` instead.

  - `PluginID string`

    Same as `qualified_plugin_name`. A future API version will return the plugin's ID here instead.

  - `PluginName string`

    Name of the plugin

  - `QualifiedPluginName string`

    Plugin and marketplace name (e.g. `serena@claude-plugins-official`). Null if it isn't known.

  - `ChatCoworkUnifiedMetrics AnalyticsPluginChatCoworkUnifiedMetrics Optional`

    Plugin use recorded while members had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on. A count is null in date-range mode where it cannot be computed. Omitted from the response where Chat and Cowork unified is not available.

    - `DistinctSessionPluginUsedCount int64`

      Same measure as `cowork_metrics.distinct_session_plugin_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Null on aggregated rows where a distinct count cannot be computed.

  - `Product string Optional`

    Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`.

  - `RBACGroupID string Optional`

    Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

  - `RBACGroupName string Optional`

    Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

  - `UserID string Optional`

    Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Analytics.Plugins.List(context.TODO(), anthropic.OrganizationAnalyticsPluginListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

## Organization › Analytics › Skills

### Get Skill Usage

`client.Organization.Analytics.Skills.List(ctx, query) (*PageCursor[AnalyticsSkillActivity], error)`

**GET** `/v1/organizations/analytics/skills`

Get per-skill usage for a given day, with cursor-based pagination.

Returns skill usage metrics for the organization, sorted by skill name.
Use `group_by[]` to break usage out per member, per RBAC group, or per
product surface, and `filter[]` to scope results; the parameter
descriptions list the supported dimensions. Available to organizations
on a Claude Enterprise plan. Requires an API key with the
`read:analytics` scope.

#### Parameters

- `query OrganizationAnalyticsSkillListParams`

  - `Date param.Opt[Time] Optional` (query parameter)

    UTC date in YYYY-MM-DD format. The day to get skill usage for. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01.

    format: date

  - `EndingDate param.Opt[Time] Optional` (query parameter)

    UTC date in YYYY-MM-DD format. End of the date range (exclusive); only valid with `starting_date`. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day), so this can be at most today — which is also the default when omitted, resolved once when the first page is served and reused for the rest of the pagination sequence. At most 366 days after `starting_date`.

    format: date

  - `Filter []string Optional` (query parameter)

    Filters as `dimension:value`, e.g. `filter[]=rbac_group_id:{id}`. Repeat the param for OR within a dimension and across dimensions for AND. Supported dimensions on this endpoint: `product`, `rbac_group_id`, `share_status`, `skill_name`, `user_id`. Value forms: `product` is one of `chat_cowork_unified`, `chat`, `claude_code`, `cowork`, or `office_agent`; `rbac_group_id` takes the tagged id (`rbac_group_...`, as emitted in responses and by the spend-limits API) or a bare group UUID, and matches users who held the group at any point during each covered UTC day (time-of-usage attribution); `share_status` is one of `organization`, `private`, or `public`; `skill_name` matches case-insensitively; `user_id` takes a tagged user id (`user_...`), as emitted in responses. An unsupported dimension returns 400. At most 100 entries. `chat_cowork_unified` is accepted as a `product` value only where Chat and Cowork unified is available.

    maxItems: 100

  - `GroupBy []AnalyticsSkillGroupBy Optional` (query parameter)

    Dimensions to break results out by (e.g. `group_by[]=user_id`). Supported on this endpoint: `product`, `rbac_group_id`, `user_id`. Grouped rows carry the requested dimension values as additional fields and paginate like ungrouped responses via `next_page`; an unsupported dimension returns 400. `rbac_group_id` attributes a user to every group they held at any point during each covered UTC day, so grouped rows are not an exclusive partition and can sum above org-level totals. At most 100 entries.

    maxItems: 100

    - `const AnalyticsSkillGroupByProduct AnalyticsSkillGroupBy = "product"`

    - `const AnalyticsSkillGroupByRBACGroupID AnalyticsSkillGroupBy = "rbac_group_id"`

    - `const AnalyticsSkillGroupByUserID AnalyticsSkillGroupBy = "user_id"`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of results per page (1-1000, default 100).

    minimum: 1, maximum: 1000

  - `Order AnalyticsOrder Optional` (query parameter)

    Sort direction: `asc` or `desc`. Defaults to `asc` for the endpoint's sort column and to `desc` when `order_by` names a metric (a top-N ranking). Applies to `order_by`, or to the endpoint's default sort field when `order_by` is omitted.

  - `OrderBy param.Opt[string] Optional` (query parameter)

    Sort field. Supported on this endpoint: `skill_name`, `attributed_list_price`, `distinct_user_count`, `estimated_overage_spend`, `invocation_count`. An unsupported value returns 400. The default is `skill_name`. Sending it, or `order` without `order_by`, returns 400 if the request also has `group_by[]` or a filter on `product`, `rbac_group_id`, or `user_id`.

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page` field.

  - `StartingDate param.Opt[Time] Optional` (query parameter)

    UTC date in YYYY-MM-DD format. Start of a date range (inclusive). Enables rollup mode: one row per entity aggregated over the whole range — addable counters are summed across days, and a distinct count is never summed where summing could double-count (a field's range value is recomputed exactly over the window, approximate with typical error under 2%, null, or — for the creation-event counts, whose per-day values cannot overlap — a per-day sum that is itself exact; each field's own description says which). Use either `date` or `starting_date`, not both. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01.

    format: date

#### Returns

- `type AnalyticsSkillActivity`

  Per-skill activity data for a given day.

  - `AttributedListPrice string`

    List-price (rate-card) value of the member requests attributed to this skill, as a decimal string in the minor unit of `currency` (cents for USD), from Claude Code, Cowork, and Office Agent request-level attribution — the value of requests that involved the skill, not the skill's incremental cost. Unlike `estimated_overage_spend` this reflects usage value regardless of how it was funded — seat-covered usage counts — but it is undiscounted and does not tie to billed spend or the organization's spend reporting. claude.ai chat usage carries no request-level attribution and contributes nothing: the field is null on `chat` product rows and on `office_agent` product cuts dated before 2026-06-18 (the Office Agent attribution data-start), and on ungrouped rows it covers the Claude Code + Cowork + Office Agent share only (null when no attributable usage exists). Also null under the same conditions as `estimated_overage_spend` (spend reporting not enabled for this organization, `office_agent` product cuts before the 2026-06-18 data-start). "0" means attributable usage existed but none was attributed to this skill. Addable across days: date-range rollup mode returns the window's sum. On `group_by[]` and `filter[]` shapes both amounts can total below the ungrouped value for the same skill over the same date or range: spend attributed to a member–skill pair with no counted usage on that day is excluded from those cuts.

  - `ChatMetrics AnalyticsSkillChatMetrics`

    Claude.ai activity metrics for a single skill on a given day.

    - `DistinctConversationSkillUsedCount int64`

      Number of distinct conversations in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

  - `ClaudeCodeMetrics AnalyticsSkillClaudeCodeMetrics`

    Claude Code activity metrics for a single skill on a given day.

    - `DistinctSessionSkillUsedCount int64`

      Number of distinct Claude Code sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

  - `CoworkMetrics AnalyticsSkillCoworkMetrics`

    Cowork activity metrics for a single skill on a given day.

    - `DistinctSessionSkillUsedCount int64`

      Number of distinct Cowork sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

  - `Currency string`

    Currency for this row's monetary fields (`estimated_overage_spend` and `attributed_list_price`), as an uppercase ISO-4217 code. Always "USD" when either amount is populated; null whenever both amounts are null.

  - `DistinctUserCount int64`

    Number of distinct users who used the skill on the requested day, or, in date-range mode, over the requested window — recomputed as an exact distinct count over the window, never a sum of per-day values. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted.

  - `EnableCount int64`

    Distinct accounts that enabled this skill on the requested day (claude.ai only — the skill analog of plugin `install_count`). The count is org-wide: null when enable reporting is not enabled for this organization, or when the request scopes to `user_id` / `rbac_group_id` / `product` via `group_by[]` or `filter[]` (an org-wide count would be misleading on per-cut rows). A distinct count, not an event count: summing across days double-counts members who enable the skill on more than one day, so it is also null in date-range rollup mode (`starting_date`/`ending_date`).

  - `EstimatedOverageSpend string`

    Estimated overage spend attributed to this skill, as a decimal string in the minor unit of `currency` (cents for USD; "1250" is $12.50, fractional cents possible) — an allocation of each member's daily post-discount, pre-credit metered overage spend (the same cost basis as the organization's spend reporting and the Cost & Usage API, so per-skill figures are directly comparable; spend with no skill attribution — including any member-day without skill invocations — is not represented, so skill rows sum to at most those totals) across the skills the member used. Overage only: usage covered by included seat allowances bills nothing and allocates $0 here — see `attributed_list_price` for the funding-independent usage-value companion. Claude Code, Cowork, and Office Agent spend use request-level skill attribution; claude.ai chat spend is approximated proportionally to skill-invoking messages. An estimate, not a billing number — and the cost of the requests/messages that involved the skill, not the skill's incremental cost (the same request would still have cost something without the skill active). "0" means no overage spend was attributed; null when spend reporting is not enabled for this organization, on `office_agent` product cuts dated before 2026-06-18 (the Office Agent attribution data-start). Addable across days: date-range rollup mode (`starting_date`/`ending_date`) returns the window's sum. With `group_by[]=user_id` each row carries the user's own attributed spend. On `group_by[]` and `filter[]` shapes both amounts can total below the ungrouped value for the same skill over the same date or range: spend attributed to a member–skill pair with no counted usage on that day is excluded from those cuts.

  - `InvocationCount int64`

    Total number of times this skill was invoked on the requested day (the skill analog of plugin `invocation_count`). Unlike `distinct_user_count` — which answers '\# of users' — this is the true '# of uses'. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Null when invocation reporting is not enabled for this organization. Sum across a date range for total uses in the window — date-range rollup mode (`starting_date`/`ending_date`) returns this sum directly.

  - `OfficeMetrics AnalyticsSkillOfficeMetrics`

    Office Agent activity metrics for a single skill on a given day, broken out by Office product.

    - `Excel AnalyticsSkillOfficeProductMetrics`

      Office Agent activity metrics for a single skill on a given day within one Office product.

      - `DistinctSessionSkillUsedCount int64`

        Number of distinct Office Agent sessions in which the skill was used. A skill counts as used only when it is explicitly activated — the model (or the user, via the skill's slash command) invokes it, reading its instructions into context as part of that activation. Skills that are merely installed or listed as available, or whose content reaches the context without an activation (preloaded, hook-injected, or read as a plain file), are not counted. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

    - `Outlook AnalyticsSkillOfficeProductMetrics`

      Office Agent activity metrics for a single skill on a given day within one Office product.

    - `Powerpoint AnalyticsSkillOfficeProductMetrics`

      Office Agent activity metrics for a single skill on a given day within one Office product.

    - `Word AnalyticsSkillOfficeProductMetrics`

      Office Agent activity metrics for a single skill on a given day within one Office product.

  - `PluginID string`

    ID of the plugin that the skill came from, as the Plugins API returns it. Null if that isn't known, and for Anthropic's plugins.

  - `ShareStatus AnalyticsSkillActivityShareStatus`

    Skill share status (claude.ai only): one of `private`, `organization`, or `public`. Null for skills used only in Claude Code or Office (no per-skill share-status concept) and when share-status reporting is not yet available for the organization. Filterable via `filter[]=share_status:{value}`.

    - `const AnalyticsSkillActivityShareStatusOrganization AnalyticsSkillActivityShareStatus = "organization"`

    - `const AnalyticsSkillActivityShareStatusPrivate AnalyticsSkillActivityShareStatus = "private"`

    - `const AnalyticsSkillActivityShareStatusPublic AnalyticsSkillActivityShareStatus = "public"`

  - `SkillDisplayName string`

    Human-readable display name for rows whose `skill_name` is an opaque skill id (user/organization skill types and plugin-delivered skills, whose user-defined names usage reports generally withhold). Organization-shared skills and skills delivered by the organization's own plugins (its plugin marketplaces and its library) resolve; plugin skill names are shown without their 'plugin:' prefix. The literal 'unknown' bucket row gets a fixed 'Unknown skill' label. For a member's own skill (private or personal-plugin) it is null, except when the skill's owner used it from Claude Code or Cowork in the requested period: then it shows the name that client reported at the time. Apart from that, the names of members' own skills are not disclosed to analytics-key holders. Also null for Anthropic-provided plugin skills (not resolved), for an organization skill or plugin whose name can no longer be found (for example, one since deleted), when `skill_name` is already a display name, or when display-name resolution is not enabled for this organization.

  - `SkillName string`

    Name of the skill

  - `ChatCoworkUnifiedMetrics AnalyticsSkillChatCoworkUnifiedMetrics Optional`

    Skill use recorded while members had Chat and Cowork unified (Cowork's features inside claude.ai chat) turned on, split into chat conversations and Cowork sessions. A count is null in date-range mode where it cannot be computed. Omitted from the response where Chat and Cowork unified is not available.

    - `Chat AnalyticsSkillChatCoworkUnifiedChatMetrics`

      A skill's use in chat conversations recorded while members had
      Chat and Cowork unified turned on.

      - `DistinctConversationSkillUsedCount int64`

        Same measure as `chat_metrics.distinct_conversation_skill_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

    - `Sessions AnalyticsSkillChatCoworkUnifiedSessionsMetrics`

      A skill's use in Cowork sessions recorded while members had Chat
      and Cowork unified turned on.

      - `DistinctSessionSkillUsedCount int64`

        Same measure as `cowork_metrics.distinct_session_skill_used_count`, for activity recorded while members had Chat and Cowork unified turned on. Approximate (typical error <2%) in date-range mode. Null on aggregated rows where a distinct count cannot be computed.

  - `Product string Optional`

    Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`.

  - `RBACGroupID string Optional`

    Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

  - `RBACGroupName string Optional`

    Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

  - `UserID string Optional`

    Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Analytics.Skills.List(context.TODO(), anthropic.OrganizationAnalyticsSkillListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

## Organization › Analytics › Artifacts

### Get Artifact Activity

`client.Organization.Analytics.Artifacts.List(ctx, query) (*PageCursor[AnalyticsArtifactActivity], error)`

**GET** `/v1/organizations/analytics/artifacts`

Get artifact-creation activity for a given day, broken out by MIME type.

Returns the full (`artifact_type`, `is_shared`) cube for the organization;
`next_page` is null except for grouped queries, which paginate. The cube
can be broken out per product, per member, or per RBAC group via
`group_by[]`, and scoped via `filter[]`. Requires an API key with the
`read:analytics` scope.

#### Parameters

- `query OrganizationAnalyticsArtifactListParams`

  - `Date Time` (query parameter)

    UTC date in YYYY-MM-DD format. The day to get artifact activity for. Data is typically available with a 1-day lag (varies by query; the error for a too-recent date names the latest available day) and may be revised by a few percent over the following days. No earlier than 2026-01-01.

    format: date

  - `Filter []string Optional` (query parameter)

    Filters as `dimension:value`, e.g. `filter[]=rbac_group_id:{id}`. Repeat the param for OR within a dimension and across dimensions for AND. Supported dimensions on this endpoint: `artifact_type`, `is_shared`, `product`, `rbac_group_id`, `user_id`. Value forms: `artifact_type` is a canonical artifact MIME type (e.g. `text/markdown`) or `other`; `is_shared` is `true` or `false`; `product` is `chat_cowork_unified`, `chat`, `claude_code`, or `cowork` (the surfaces that create artifacts); `rbac_group_id` takes the tagged id (`rbac_group_...`, as emitted in responses and by the spend-limits API) or a bare group UUID, and matches users who held the group at any point during each covered UTC day (time-of-usage attribution); `user_id` takes a tagged user id (`user_...`), as emitted in responses. An unsupported dimension returns 400. At most 100 entries. `chat_cowork_unified` is accepted as a `product` value only where Chat and Cowork unified is available.

    maxItems: 100

  - `GroupBy []AnalyticsArtifactGroupBy Optional` (query parameter)

    Dimensions to break results out by: `product`, `user_id` and/or `rbac_group_id`. The ungrouped artifact-type cube is finite and returned in full; grouped queries multiply the cube and paginate via `next_page`. `product` takes the values `chat_cowork_unified`, `chat`, `claude_code`, or `cowork` (the surfaces that create artifacts). `rbac_group_id` attributes a user to every group they held at any point during the requested UTC day, so grouped rows are not an exclusive partition. At most 100 entries.

    maxItems: 100

    - `const AnalyticsArtifactGroupByProduct AnalyticsArtifactGroupBy = "product"`

    - `const AnalyticsArtifactGroupByRBACGroupID AnalyticsArtifactGroupBy = "rbac_group_id"`

    - `const AnalyticsArtifactGroupByUserID AnalyticsArtifactGroupBy = "user_id"`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Maximum rows to return (1-1000, default 100). The ungrouped artifact-type cube is finite and returned in full; `limit` is the page size only when `group_by[]` multiplies the cube.

    minimum: 1, maximum: 1000

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page` field. Only valid with `group_by[]` — the ungrouped cube is never paginated.

#### Returns

- `type AnalyticsArtifactActivity`

  Artifact-creation activity for one (`artifact_type`, `is_shared`) bucket
  on a given day.

  Artifacts form a small finite cube — the canonical MIME type (8 values incl.
  `other`) crossed with shared-vs-private — so the response is the full set of
  non-empty buckets, not a ranked/paginated list. Claude Code and Cowork
  artifacts report under `text/html` and are counted from 2026-08-17
  onward; earlier days contain claude.ai chat artifacts only. With
  `group_by[]=product` / `user_id` / `rbac_group_id` each row is further
  split by the flat group keys and counts are scoped to that cut.

  - `ArtifactType string`

    Canonical artifact MIME type (e.g. `text/markdown`, `application/vnd.ant.react`, `image/svg+xml`), or `other`. Claude Code and Cowork artifacts report as `text/html`.

  - `ArtifactsCreatedCount int64`

    Number of artifacts created in this bucket on the requested day

  - `DistinctUserCount int64`

    Number of distinct users who created artifacts in this bucket on the requested day

  - `IsShared bool`

    Whether the artifacts in this bucket have ever been shared (a Claude Code / Cowork artifact is shared once anyone beyond its creator may open it: named members, the whole organization, or anyone with the link).

  - `PublishedArtifactsCreatedCount int64`

    Number of those artifacts that have been published (for Claude Code / Cowork artifacts: open to anyone with the link); never exceeds `artifacts_created_count`

  - `Product string Optional`

    Product that produced this row's activity: one of `chat`, `claude_code`, `cowork`, `office_agent`, or `chat_cowork_unified` (Chat and Cowork unified). These are the canonical Cost & Usage product names; an `office_agent` row's per-surface breakdown is in its `office_metrics`. On `/plugins` only `cowork`, `claude_code` and `chat_cowork_unified` occur (the only surfaces with plugin attribution); on `/artifacts` only `chat`, `claude_code`, `cowork` and `chat_cowork_unified` occur (the surfaces that create artifacts); `/apps/chat/projects` does not support the product dimension (a `product` entry in `group_by[]` or `filter[]` there is rejected). Present only when the request grouped by `product`.

  - `RBACGroupID string Optional`

    Tagged RBAC group identifier (`rbac_group_...`), matching the spend-limits API spelling. Present only when the request grouped by `rbac_group_id`.

  - `RBACGroupName string Optional`

    Resolved RBAC group display name, alongside `rbac_group_id` when name resolution is available. Null if the group has been deleted or its name could not be resolved; `rbac_group_id` remains the stable key.

  - `UserID string Optional`

    Tagged user identifier (e.g. `user_...`). Present only when the request grouped by `user_id`.

#### Example

```go
package main

import (
	"context"
	"fmt"
	"time"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Analytics.Artifacts.List(context.TODO(), anthropic.OrganizationAnalyticsArtifactListParams{
		Date: time.Now(),
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

## Organization › Spend Limits › Effective

### List Effective Spend Limits

`client.Organization.SpendLimits.Effective.List(ctx, query) (*PageCursor[SpendSummary], error)`

**GET** `/v1/organizations/spend_limits/effective`

List each member's effective spend limit and period-to-date spend.

Returns one row per (member, period) the member resolves a spend limit
for, with the `source` scope the spend limit was inherited from.
Paginates by member, so a member's periods never split across pages.
Supported for Claude Enterprise organizations only, not for Claude Console
organizations.

#### Parameters

- `query OrganizationSpendLimitEffectiveListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Maximum number of members per page. A member's period rows never split across pages, so a page may carry more rows than this. Defaults to `20`.

    minimum: 1, maximum: 1000

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page` field.

  - `Period []SpendLimitPeriod Optional` (query parameter)

    Restrict the report to these limit periods. Omit to return one row per period each member resolves a spend limit for.

    maxItems: 3

    - `const SpendLimitPeriodDaily SpendLimitPeriod = "daily"`

    - `const SpendLimitPeriodMonthly SpendLimitPeriod = "monthly"`

    - `const SpendLimitPeriodWeekly SpendLimitPeriod = "weekly"`

  - `UserIDs []string Optional` (query parameter)

    Restrict the report to these members, by tagged user ID (`user_...`). At most 100 entries.

    maxItems: 100

#### Returns

- `type SpendSummary`

  Per-member effective-limit report row (`GET /spend_limits/effective`).

  - `Actor SpendSummaryActorUnion`

    - `type SpendLimitUserActor`

      A user within the organization. `name` and `email_address` are
      null when the underlying account is unavailable or has been deleted;
      `deleted` is true only for deleted accounts.

      - `Type UserActor`

        Actor type. Always `user_actor`.

        default: user_actor

      - `Deleted bool`

        True only when the underlying account has been deleted.

        default: false

      - `EmailAddress string`

        The user's email address. Null when the account is unavailable or has been deleted.

      - `Name string`

        The user's current display name. Null when the account is unavailable, has been deleted, or has no name set.

      - `UserID string`

        Tagged ID of the user.

    - `type SpendLimitScopedAPIKeyActor`

      A scoped Admin API key acting on behalf of the organization.

      - `Type ScopedAPIKeyActor`

        default: scoped_api_key_actor

      - `ScopedAPIKeyID string`

  - `Amount string`

    Effective limit amount as a non-negative integer decimal string in the minor unit of `currency` (cents for USD). `null` means no limit applies for this row's `period` — each period resolves independently, so another period may still cap this member.

  - `AutoRaise SpendLimitAutoRaise`

    The `auto_raise` of the limit that `spend_limit_id` identifies: `null` unless `source` is the member's own per-user limit (type `user`) and that limit has an automatic raise.

    - `ExpiresAt Time`

      RFC 3339 datetime at which the raise expires: the start of the limit's next period. The limit keeps the raised amount until Anthropic reverts it some time later, so this can be in the past.

      format: date-time

    - `RevertsTo SpendLimitAutoRaiseRevertsToUnion`

      What the revert does: restore the member's earlier per-user amount, or remove this limit so an inherited one applies again.

      - `type SpendLimitAutoRaiseRevertsToAmount`

        The member had a per-user limit before the raise. The revert restores
        this amount.

        - `Type Amount`

          Always `amount` for this variant.

          default: amount

        - `Amount string`

          The per-user limit the member had before the raise, as a non-negative integer decimal string in the minor unit of the limit's `currency`.

      - `type SpendLimitAutoRaiseRevertsToInherited`

        The member had no per-user limit for this period before the raise. The
        revert removes this limit, and any inherited limit applies again.

        - `Type Inherited`

          Always `inherited` for this variant.

          default: inherited

    - `SpendLimitIncreaseRequestID string`

      Tagged ID (`slir_...`) of the spend-limit increase request whose automatic approval set this limit.

  - `Currency string`

    ISO 4217 code of the organization's billing currency; the unit for `amount` and `period_to_date_spend`.

  - `Period SpendLimitPeriod`

    Period this row's effective limit and spend are reported for.

    - `const SpendLimitPeriodDaily SpendLimitPeriod = "daily"`

    - `const SpendLimitPeriodMonthly SpendLimitPeriod = "monthly"`

    - `const SpendLimitPeriodWeekly SpendLimitPeriod = "weekly"`

  - `PeriodToDateSpend string`

    The member's spend so far in the current period, as a non-negative decimal string in the minor unit of `currency` (cents for USD). May carry fractional minor units up to three decimal places (e.g. `"12050.5"`) — metered usage is not rounded to whole cents. Reads as `"0"` when the spend reading is temporarily unavailable.

  - `Scope SpendSummaryScopeUnion`

    - `type SpendLimitUserScope`

      Scope selecting a single member of the organization.

      - `Type User`

        Scope type. Always `user` for this scope.

        default: user

      - `UserID string`

        Tagged ID of the member the spend limit applies to.

    - `type SpendLimitSeatTierScope`

      - `Type SeatTier`

        default: seat_tier

      - `SeatTier string`

    - `type SpendLimitRBACGroupScope`

      - `Type RBACGroup`

        default: rbac_group

      - `RBACGroupID string`

    - `type SpendLimitOrganizationServiceScope`

      - `Type OrganizationService`

        default: organization_service

      - `Service string`

    - `type SpendLimitOrganizationScope`

      - `Type Organization`

        default: organization

    - `type SpendLimitWorkspaceScope`

      Scope selecting one workspace of a Claude Console organization.

      - `Type Workspace`

        Scope type. Always `workspace` for this scope.

        default: workspace

      - `WorkspaceID string`

        Tagged ID of the workspace the spend limit applies to.

    - `type SpendLimitUsageTierScope`

      Scope of the monthly spend cap Anthropic sets for a Claude Console
      organization from its usage tier, or a higher cap Anthropic granted the
      organization. Read-only; its `created_at` and `updated_at` are the
      organization's creation time, so `amount` can change while `updated_at` stays
      the same.

      - `Type UsageTier`

        Scope type. Always `usage_tier` for this scope.

        default: usage_tier

  - `Source SpendSummarySourceUnion`

    - `type SpendLimitUserScope`

      Scope selecting a single member of the organization.

    - `type SpendLimitSeatTierScope`

    - `type SpendLimitRBACGroupScope`

    - `type SpendLimitOrganizationServiceScope`

    - `type SpendLimitOrganizationScope`

    - `type SpendLimitWorkspaceScope`

      Scope selecting one workspace of a Claude Console organization.

    - `type SpendLimitUsageTierScope`

      Scope of the monthly spend cap Anthropic sets for a Claude Console
      organization from its usage tier, or a higher cap Anthropic granted the
      organization. Read-only; its `created_at` and `updated_at` are the
      organization's creation time, so `amount` can change while `updated_at` stays
      the same.

  - `SpendLimitID string`

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeOrganizationTypeNotSupported` (HTTP status 400, error code `organization_type_not_supported`)

  The endpoint does not support the organization's type. Each endpoint's description says which organization types it supports.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.SpendLimits.Effective.List(context.TODO(), anthropic.OrganizationSpendLimitEffectiveListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

## Organization › Spend Limits › Increase Requests

### List Spend Limit Increase Requests

`client.Organization.SpendLimits.IncreaseRequests.List(ctx, query) (*PageCursor[SpendLimitIncreaseRequest], error)`

**GET** `/v1/organizations/spend_limit_increase_requests`

List spend limit increase requests, most recent first.

Pending requests include a live `spend_summary` for the requester.
Requests whose requester is no longer a member are excluded.

#### Parameters

- `query OrganizationSpendLimitIncreaseRequestListParams`

  - `ActorIDs []string Optional` (query parameter)

    Filter by requester, as `user_...` tagged IDs.

  - `Limit param.Opt[int64] Optional` (query parameter)

    minimum: 1, maximum: 1000

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page`.

  - `Status []SpendLimitIncreaseRequestStatus Optional` (query parameter)

    Filter by status. Omit to return all.

    - `const SpendLimitIncreaseRequestStatusApproved SpendLimitIncreaseRequestStatus = "approved"`

    - `const SpendLimitIncreaseRequestStatusDenied SpendLimitIncreaseRequestStatus = "denied"`

    - `const SpendLimitIncreaseRequestStatusPending SpendLimitIncreaseRequestStatus = "pending"`

#### Returns

- `type SpendLimitIncreaseRequest`

  - `Type SpendLimitIncreaseRequest`

    default: spend_limit_increase_request

  - `ID string`

  - `Actor SpendLimitIncreaseRequestActorUnion`

    Who submitted the increase request.

    - `type SpendLimitUserActor`

      A user within the organization. `name` and `email_address` are
      null when the underlying account is unavailable or has been deleted;
      `deleted` is true only for deleted accounts.

      - `Type UserActor`

        Actor type. Always `user_actor`.

        default: user_actor

      - `Deleted bool`

        True only when the underlying account has been deleted.

        default: false

      - `EmailAddress string`

        The user's email address. Null when the account is unavailable or has been deleted.

      - `Name string`

        The user's current display name. Null when the account is unavailable, has been deleted, or has no name set.

      - `UserID string`

        Tagged ID of the user.

    - `type SpendLimitScopedAPIKeyActor`

      A scoped Admin API key acting on behalf of the organization.

      - `Type ScopedAPIKeyActor`

        default: scoped_api_key_actor

      - `ScopedAPIKeyID string`

  - `CreatedAt Time`

    format: date-time

  - `Period SpendLimitPeriod`

    - `const SpendLimitPeriodDaily SpendLimitPeriod = "daily"`

    - `const SpendLimitPeriodMonthly SpendLimitPeriod = "monthly"`

    - `const SpendLimitPeriodWeekly SpendLimitPeriod = "weekly"`

  - `Resolution SpendLimitIncreaseRequestResolutionUnion`

    How the request was resolved, or `null` while it is pending.

    - `type SpendLimitIncreaseRequestDecisionResolution`

      The request was resolved in some way other than automatic approval: an
      approve or deny call to this API, an admin's action in claude.ai, or an
      action by Anthropic.

      - `Type Decision`

        Always `decision` for this variant.

        default: decision

    - `type SpendLimitIncreaseRequestAutoApprovalResolution`

      The request was approved automatically under the organization's
      auto-approval setting. The member's per-user limit for the request's
      `period` was raised by a fixed amount for the rest of that period. While
      the raise is in place, that limit's `auto_raise` field says when it
      expires.

      - `Type AutoApproval`

        Always `auto_approval` for this variant.

        default: auto_approval

      - `Amount string`

        The per-user limit the approval set, as a non-negative integer decimal string in the minor unit of `currency`.

      - `Currency string`

        ISO 4217 code of the currency of `amount` and `increase_amount`.

      - `IncreaseAmount string`

        What the approval added to the limit that stopped the member, as a non-negative integer decimal string in the minor unit of `currency`.

  - `ResolvedAt Time`

    format: date-time

  - `ResolvedBy SpendLimitIncreaseRequestResolvedByUnion`

    Who approved or denied the increase request.

    - `type SpendLimitUserActor`

      A user within the organization. `name` and `email_address` are
      null when the underlying account is unavailable or has been deleted;
      `deleted` is true only for deleted accounts.

    - `type SpendLimitScopedAPIKeyActor`

      A scoped Admin API key acting on behalf of the organization.

  - `SpendSummary SpendSummary`

    Per-member effective-limit report row (`GET /spend_limits/effective`).

    - `Actor SpendSummaryActorUnion`

      - `type SpendLimitUserActor`

        A user within the organization. `name` and `email_address` are
        null when the underlying account is unavailable or has been deleted;
        `deleted` is true only for deleted accounts.

      - `type SpendLimitScopedAPIKeyActor`

        A scoped Admin API key acting on behalf of the organization.

    - `Amount string`

      Effective limit amount as a non-negative integer decimal string in the minor unit of `currency` (cents for USD). `null` means no limit applies for this row's `period` — each period resolves independently, so another period may still cap this member.

    - `AutoRaise SpendLimitAutoRaise`

      The `auto_raise` of the limit that `spend_limit_id` identifies: `null` unless `source` is the member's own per-user limit (type `user`) and that limit has an automatic raise.

      - `ExpiresAt Time`

        RFC 3339 datetime at which the raise expires: the start of the limit's next period. The limit keeps the raised amount until Anthropic reverts it some time later, so this can be in the past.

        format: date-time

      - `RevertsTo SpendLimitAutoRaiseRevertsToUnion`

        What the revert does: restore the member's earlier per-user amount, or remove this limit so an inherited one applies again.

        - `type SpendLimitAutoRaiseRevertsToAmount`

          The member had a per-user limit before the raise. The revert restores
          this amount.

          - `Type Amount`

            Always `amount` for this variant.

            default: amount

          - `Amount string`

            The per-user limit the member had before the raise, as a non-negative integer decimal string in the minor unit of the limit's `currency`.

        - `type SpendLimitAutoRaiseRevertsToInherited`

          The member had no per-user limit for this period before the raise. The
          revert removes this limit, and any inherited limit applies again.

          - `Type Inherited`

            Always `inherited` for this variant.

            default: inherited

      - `SpendLimitIncreaseRequestID string`

        Tagged ID (`slir_...`) of the spend-limit increase request whose automatic approval set this limit.

    - `Currency string`

      ISO 4217 code of the organization's billing currency; the unit for `amount` and `period_to_date_spend`.

    - `Period SpendLimitPeriod`

      Period this row's effective limit and spend are reported for.

    - `PeriodToDateSpend string`

      The member's spend so far in the current period, as a non-negative decimal string in the minor unit of `currency` (cents for USD). May carry fractional minor units up to three decimal places (e.g. `"12050.5"`) — metered usage is not rounded to whole cents. Reads as `"0"` when the spend reading is temporarily unavailable.

    - `Scope SpendSummaryScopeUnion`

      - `type SpendLimitUserScope`

        Scope selecting a single member of the organization.

        - `Type User`

          Scope type. Always `user` for this scope.

          default: user

        - `UserID string`

          Tagged ID of the member the spend limit applies to.

      - `type SpendLimitSeatTierScope`

        - `Type SeatTier`

          default: seat_tier

        - `SeatTier string`

      - `type SpendLimitRBACGroupScope`

        - `Type RBACGroup`

          default: rbac_group

        - `RBACGroupID string`

      - `type SpendLimitOrganizationServiceScope`

        - `Type OrganizationService`

          default: organization_service

        - `Service string`

      - `type SpendLimitOrganizationScope`

        - `Type Organization`

          default: organization

      - `type SpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

        - `Type Workspace`

          Scope type. Always `workspace` for this scope.

          default: workspace

        - `WorkspaceID string`

          Tagged ID of the workspace the spend limit applies to.

      - `type SpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

        - `Type UsageTier`

          Scope type. Always `usage_tier` for this scope.

          default: usage_tier

    - `Source SpendSummarySourceUnion`

      - `type SpendLimitUserScope`

        Scope selecting a single member of the organization.

      - `type SpendLimitSeatTierScope`

      - `type SpendLimitRBACGroupScope`

      - `type SpendLimitOrganizationServiceScope`

      - `type SpendLimitOrganizationScope`

      - `type SpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

      - `type SpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

    - `SpendLimitID string`

  - `Status SpendLimitIncreaseRequestStatus`

    - `const SpendLimitIncreaseRequestStatusApproved SpendLimitIncreaseRequestStatus = "approved"`

    - `const SpendLimitIncreaseRequestStatusDenied SpendLimitIncreaseRequestStatus = "denied"`

    - `const SpendLimitIncreaseRequestStatusPending SpendLimitIncreaseRequestStatus = "pending"`

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.SpendLimits.IncreaseRequests.List(context.TODO(), anthropic.OrganizationSpendLimitIncreaseRequestListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

### Get Spend Limit Increase Request

`client.Organization.SpendLimits.IncreaseRequests.Get(ctx, spendLimitIncreaseRequestID) (*SpendLimitIncreaseRequest, error)`

**GET** `/v1/organizations/spend_limit_increase_requests/{spend_limit_increase_request_id}`

Retrieve a spend limit increase request.

While `pending`, the response includes a live `spend_summary` for the
requester at the request's period.

#### Parameters

- `spendLimitIncreaseRequestID string` (path parameter)

  ID of the spend limit increase request.

#### Returns

- `type SpendLimitIncreaseRequest`

  - `Type SpendLimitIncreaseRequest`

    default: spend_limit_increase_request

  - `ID string`

  - `Actor SpendLimitIncreaseRequestActorUnion`

    Who submitted the increase request.

    - `type SpendLimitUserActor`

      A user within the organization. `name` and `email_address` are
      null when the underlying account is unavailable or has been deleted;
      `deleted` is true only for deleted accounts.

      - `Type UserActor`

        Actor type. Always `user_actor`.

        default: user_actor

      - `Deleted bool`

        True only when the underlying account has been deleted.

        default: false

      - `EmailAddress string`

        The user's email address. Null when the account is unavailable or has been deleted.

      - `Name string`

        The user's current display name. Null when the account is unavailable, has been deleted, or has no name set.

      - `UserID string`

        Tagged ID of the user.

    - `type SpendLimitScopedAPIKeyActor`

      A scoped Admin API key acting on behalf of the organization.

      - `Type ScopedAPIKeyActor`

        default: scoped_api_key_actor

      - `ScopedAPIKeyID string`

  - `CreatedAt Time`

    format: date-time

  - `Period SpendLimitPeriod`

    - `const SpendLimitPeriodDaily SpendLimitPeriod = "daily"`

    - `const SpendLimitPeriodMonthly SpendLimitPeriod = "monthly"`

    - `const SpendLimitPeriodWeekly SpendLimitPeriod = "weekly"`

  - `Resolution SpendLimitIncreaseRequestResolutionUnion`

    How the request was resolved, or `null` while it is pending.

    - `type SpendLimitIncreaseRequestDecisionResolution`

      The request was resolved in some way other than automatic approval: an
      approve or deny call to this API, an admin's action in claude.ai, or an
      action by Anthropic.

      - `Type Decision`

        Always `decision` for this variant.

        default: decision

    - `type SpendLimitIncreaseRequestAutoApprovalResolution`

      The request was approved automatically under the organization's
      auto-approval setting. The member's per-user limit for the request's
      `period` was raised by a fixed amount for the rest of that period. While
      the raise is in place, that limit's `auto_raise` field says when it
      expires.

      - `Type AutoApproval`

        Always `auto_approval` for this variant.

        default: auto_approval

      - `Amount string`

        The per-user limit the approval set, as a non-negative integer decimal string in the minor unit of `currency`.

      - `Currency string`

        ISO 4217 code of the currency of `amount` and `increase_amount`.

      - `IncreaseAmount string`

        What the approval added to the limit that stopped the member, as a non-negative integer decimal string in the minor unit of `currency`.

  - `ResolvedAt Time`

    format: date-time

  - `ResolvedBy SpendLimitIncreaseRequestResolvedByUnion`

    Who approved or denied the increase request.

    - `type SpendLimitUserActor`

      A user within the organization. `name` and `email_address` are
      null when the underlying account is unavailable or has been deleted;
      `deleted` is true only for deleted accounts.

    - `type SpendLimitScopedAPIKeyActor`

      A scoped Admin API key acting on behalf of the organization.

  - `SpendSummary SpendSummary`

    Per-member effective-limit report row (`GET /spend_limits/effective`).

    - `Actor SpendSummaryActorUnion`

      - `type SpendLimitUserActor`

        A user within the organization. `name` and `email_address` are
        null when the underlying account is unavailable or has been deleted;
        `deleted` is true only for deleted accounts.

      - `type SpendLimitScopedAPIKeyActor`

        A scoped Admin API key acting on behalf of the organization.

    - `Amount string`

      Effective limit amount as a non-negative integer decimal string in the minor unit of `currency` (cents for USD). `null` means no limit applies for this row's `period` — each period resolves independently, so another period may still cap this member.

    - `AutoRaise SpendLimitAutoRaise`

      The `auto_raise` of the limit that `spend_limit_id` identifies: `null` unless `source` is the member's own per-user limit (type `user`) and that limit has an automatic raise.

      - `ExpiresAt Time`

        RFC 3339 datetime at which the raise expires: the start of the limit's next period. The limit keeps the raised amount until Anthropic reverts it some time later, so this can be in the past.

        format: date-time

      - `RevertsTo SpendLimitAutoRaiseRevertsToUnion`

        What the revert does: restore the member's earlier per-user amount, or remove this limit so an inherited one applies again.

        - `type SpendLimitAutoRaiseRevertsToAmount`

          The member had a per-user limit before the raise. The revert restores
          this amount.

          - `Type Amount`

            Always `amount` for this variant.

            default: amount

          - `Amount string`

            The per-user limit the member had before the raise, as a non-negative integer decimal string in the minor unit of the limit's `currency`.

        - `type SpendLimitAutoRaiseRevertsToInherited`

          The member had no per-user limit for this period before the raise. The
          revert removes this limit, and any inherited limit applies again.

          - `Type Inherited`

            Always `inherited` for this variant.

            default: inherited

      - `SpendLimitIncreaseRequestID string`

        Tagged ID (`slir_...`) of the spend-limit increase request whose automatic approval set this limit.

    - `Currency string`

      ISO 4217 code of the organization's billing currency; the unit for `amount` and `period_to_date_spend`.

    - `Period SpendLimitPeriod`

      Period this row's effective limit and spend are reported for.

    - `PeriodToDateSpend string`

      The member's spend so far in the current period, as a non-negative decimal string in the minor unit of `currency` (cents for USD). May carry fractional minor units up to three decimal places (e.g. `"12050.5"`) — metered usage is not rounded to whole cents. Reads as `"0"` when the spend reading is temporarily unavailable.

    - `Scope SpendSummaryScopeUnion`

      - `type SpendLimitUserScope`

        Scope selecting a single member of the organization.

        - `Type User`

          Scope type. Always `user` for this scope.

          default: user

        - `UserID string`

          Tagged ID of the member the spend limit applies to.

      - `type SpendLimitSeatTierScope`

        - `Type SeatTier`

          default: seat_tier

        - `SeatTier string`

      - `type SpendLimitRBACGroupScope`

        - `Type RBACGroup`

          default: rbac_group

        - `RBACGroupID string`

      - `type SpendLimitOrganizationServiceScope`

        - `Type OrganizationService`

          default: organization_service

        - `Service string`

      - `type SpendLimitOrganizationScope`

        - `Type Organization`

          default: organization

      - `type SpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

        - `Type Workspace`

          Scope type. Always `workspace` for this scope.

          default: workspace

        - `WorkspaceID string`

          Tagged ID of the workspace the spend limit applies to.

      - `type SpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

        - `Type UsageTier`

          Scope type. Always `usage_tier` for this scope.

          default: usage_tier

    - `Source SpendSummarySourceUnion`

      - `type SpendLimitUserScope`

        Scope selecting a single member of the organization.

      - `type SpendLimitSeatTierScope`

      - `type SpendLimitRBACGroupScope`

      - `type SpendLimitOrganizationServiceScope`

      - `type SpendLimitOrganizationScope`

      - `type SpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

      - `type SpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

    - `SpendLimitID string`

  - `Status SpendLimitIncreaseRequestStatus`

    - `const SpendLimitIncreaseRequestStatusApproved SpendLimitIncreaseRequestStatus = "approved"`

    - `const SpendLimitIncreaseRequestStatusDenied SpendLimitIncreaseRequestStatus = "denied"`

    - `const SpendLimitIncreaseRequestStatusPending SpendLimitIncreaseRequestStatus = "pending"`

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	spendLimitIncreaseRequest, err := client.Organization.SpendLimits.IncreaseRequests.Get(context.TODO(), "spend_limit_increase_request_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", spendLimitIncreaseRequest.ID)
}
```

##### Response (200)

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

### Approve Spend Limit Increase Request

`client.Organization.SpendLimits.IncreaseRequests.Approve(ctx, spendLimitIncreaseRequestID, body) (*OrganizationSpendLimitIncreaseRequestApproveResponse, error)`

**POST** `/v1/organizations/spend_limit_increase_requests/{spend_limit_increase_request_id}/approve`

Approve a pending spend limit increase request.

Writes a per-user spend limit at `amount` for the requester and
transitions the request to `approved`. `period` defaults to the period
the member was blocked on. Anthropic emails the requester unless
`suppress_notification` is set.

#### Parameters

- `spendLimitIncreaseRequestID string` (path parameter)

  ID of the spend limit increase request.

- `body OrganizationSpendLimitIncreaseRequestApproveParams`

  - `Amount string`

    New per-user spend limit as a non-negative integer decimal string (minor units).

  - `Period SpendLimitPeriod Optional`

  - `SuppressNotification param.Opt[bool] Optional`

#### Returns

- `type OrganizationSpendLimitIncreaseRequestApproveResponse`

  - `Type SpendLimitIncreaseRequest`

    default: spend_limit_increase_request

  - `ID string`

  - `Actor SpendLimitIncreaseRequestActorUnion`

    Who submitted the increase request.

    - `type SpendLimitUserActor`

      A user within the organization. `name` and `email_address` are
      null when the underlying account is unavailable or has been deleted;
      `deleted` is true only for deleted accounts.

      - `Type UserActor`

        Actor type. Always `user_actor`.

        default: user_actor

      - `Deleted bool`

        True only when the underlying account has been deleted.

        default: false

      - `EmailAddress string`

        The user's email address. Null when the account is unavailable or has been deleted.

      - `Name string`

        The user's current display name. Null when the account is unavailable, has been deleted, or has no name set.

      - `UserID string`

        Tagged ID of the user.

    - `type SpendLimitScopedAPIKeyActor`

      A scoped Admin API key acting on behalf of the organization.

      - `Type ScopedAPIKeyActor`

        default: scoped_api_key_actor

      - `ScopedAPIKeyID string`

  - `CreatedAt Time`

    format: date-time

  - `Period SpendLimitPeriod`

    - `const SpendLimitPeriodDaily SpendLimitPeriod = "daily"`

    - `const SpendLimitPeriodMonthly SpendLimitPeriod = "monthly"`

    - `const SpendLimitPeriodWeekly SpendLimitPeriod = "weekly"`

  - `Resolution SpendLimitIncreaseRequestResolutionUnion`

    How the request was resolved, or `null` while it is pending.

    - `type SpendLimitIncreaseRequestDecisionResolution`

      The request was resolved in some way other than automatic approval: an
      approve or deny call to this API, an admin's action in claude.ai, or an
      action by Anthropic.

      - `Type Decision`

        Always `decision` for this variant.

        default: decision

    - `type SpendLimitIncreaseRequestAutoApprovalResolution`

      The request was approved automatically under the organization's
      auto-approval setting. The member's per-user limit for the request's
      `period` was raised by a fixed amount for the rest of that period. While
      the raise is in place, that limit's `auto_raise` field says when it
      expires.

      - `Type AutoApproval`

        Always `auto_approval` for this variant.

        default: auto_approval

      - `Amount string`

        The per-user limit the approval set, as a non-negative integer decimal string in the minor unit of `currency`.

      - `Currency string`

        ISO 4217 code of the currency of `amount` and `increase_amount`.

      - `IncreaseAmount string`

        What the approval added to the limit that stopped the member, as a non-negative integer decimal string in the minor unit of `currency`.

  - `ResolvedAt Time`

    format: date-time

  - `ResolvedBy SpendLimitIncreaseRequestResolvedByUnion`

    Who approved or denied the increase request.

    - `type SpendLimitUserActor`

      A user within the organization. `name` and `email_address` are
      null when the underlying account is unavailable or has been deleted;
      `deleted` is true only for deleted accounts.

    - `type SpendLimitScopedAPIKeyActor`

      A scoped Admin API key acting on behalf of the organization.

  - `SpendLimit SpendLimit`

    A configured spend limit: a cap on metered spend for one scope and period.

    - `Type SpendLimit`

      Object type. Always `spend_limit`.

      default: spend_limit

    - `ID string`

      Unique tagged ID of the spend limit (`spl_...`).

    - `Amount string`

      Limit amount as a non-negative integer decimal string in the minor unit of `currency` (cents for USD): "50000" is $500.00. `null` means no numeric cap is configured at this scope — see the effective report for whether a limit applies.

    - `AutoRaise SpendLimitAutoRaise`

      Read-only. The automatic raise on this limit, or `null` if it has none. Only a Claude Enterprise member's per-user limit can have one. The raise is set when the member's spend-limit increase request is approved automatically, and Anthropic reverts the limit some time after the raise's `expires_at`. Setting the limit to a different amount before the revert, through this API or in claude.ai, ends the raise for good: this field becomes `null` and the limit is not reverted, even if a later write sets the raised amount again. Setting the same amount leaves the raise in place, and the limit still reverts. A later period's automatic approval can start a new raise on the same limit.

      - `ExpiresAt Time`

        RFC 3339 datetime at which the raise expires: the start of the limit's next period. The limit keeps the raised amount until Anthropic reverts it some time later, so this can be in the past.

        format: date-time

      - `RevertsTo SpendLimitAutoRaiseRevertsToUnion`

        What the revert does: restore the member's earlier per-user amount, or remove this limit so an inherited one applies again.

        - `type SpendLimitAutoRaiseRevertsToAmount`

          The member had a per-user limit before the raise. The revert restores
          this amount.

          - `Type Amount`

            Always `amount` for this variant.

            default: amount

          - `Amount string`

            The per-user limit the member had before the raise, as a non-negative integer decimal string in the minor unit of the limit's `currency`.

        - `type SpendLimitAutoRaiseRevertsToInherited`

          The member had no per-user limit for this period before the raise. The
          revert removes this limit, and any inherited limit applies again.

          - `Type Inherited`

            Always `inherited` for this variant.

            default: inherited

      - `SpendLimitIncreaseRequestID string`

        Tagged ID (`slir_...`) of the spend-limit increase request whose automatic approval set this limit.

    - `CreatedAt Time`

      RFC 3339 datetime at which the spend limit was created.

      format: date-time

    - `Currency string`

      ISO 4217 code of the organization's billing currency; the unit for `amount`.

    - `IsEnabled bool`

      Read-only. `false` when extra usage is switched off for this organization (`organization` limit); `amount` is kept and applies again when it's switched back on. Always `true` for other limits.

    - `Period SpendLimitPeriod`

      Length of the window the limit resets over. `amount` caps spend within each period.

    - `Scope SpendLimitScopeUnion`

      What the limit applies to. A tagged union on `type`; each variant carries the identifier for its scope.

      - `type SpendLimitUserScope`

        Scope selecting a single member of the organization.

        - `Type User`

          Scope type. Always `user` for this scope.

          default: user

        - `UserID string`

          Tagged ID of the member the spend limit applies to.

      - `type SpendLimitSeatTierScope`

        - `Type SeatTier`

          default: seat_tier

        - `SeatTier string`

      - `type SpendLimitRBACGroupScope`

        - `Type RBACGroup`

          default: rbac_group

        - `RBACGroupID string`

      - `type SpendLimitOrganizationServiceScope`

        - `Type OrganizationService`

          default: organization_service

        - `Service string`

      - `type SpendLimitOrganizationScope`

        - `Type Organization`

          default: organization

      - `type SpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

        - `Type Workspace`

          Scope type. Always `workspace` for this scope.

          default: workspace

        - `WorkspaceID string`

          Tagged ID of the workspace the spend limit applies to.

      - `type SpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

        - `Type UsageTier`

          Scope type. Always `usage_tier` for this scope.

          default: usage_tier

    - `UpdatedAt Time`

      RFC 3339 datetime at which the spend limit was last modified.

      format: date-time

  - `SpendSummary SpendSummary`

    Per-member effective-limit report row (`GET /spend_limits/effective`).

    - `Actor SpendSummaryActorUnion`

      - `type SpendLimitUserActor`

        A user within the organization. `name` and `email_address` are
        null when the underlying account is unavailable or has been deleted;
        `deleted` is true only for deleted accounts.

      - `type SpendLimitScopedAPIKeyActor`

        A scoped Admin API key acting on behalf of the organization.

    - `Amount string`

      Effective limit amount as a non-negative integer decimal string in the minor unit of `currency` (cents for USD). `null` means no limit applies for this row's `period` — each period resolves independently, so another period may still cap this member.

    - `AutoRaise SpendLimitAutoRaise`

      The `auto_raise` of the limit that `spend_limit_id` identifies: `null` unless `source` is the member's own per-user limit (type `user`) and that limit has an automatic raise.

    - `Currency string`

      ISO 4217 code of the organization's billing currency; the unit for `amount` and `period_to_date_spend`.

    - `Period SpendLimitPeriod`

      Period this row's effective limit and spend are reported for.

    - `PeriodToDateSpend string`

      The member's spend so far in the current period, as a non-negative decimal string in the minor unit of `currency` (cents for USD). May carry fractional minor units up to three decimal places (e.g. `"12050.5"`) — metered usage is not rounded to whole cents. Reads as `"0"` when the spend reading is temporarily unavailable.

    - `Scope SpendSummaryScopeUnion`

      - `type SpendLimitUserScope`

        Scope selecting a single member of the organization.

      - `type SpendLimitSeatTierScope`

      - `type SpendLimitRBACGroupScope`

      - `type SpendLimitOrganizationServiceScope`

      - `type SpendLimitOrganizationScope`

      - `type SpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

      - `type SpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

    - `Source SpendSummarySourceUnion`

      - `type SpendLimitUserScope`

        Scope selecting a single member of the organization.

      - `type SpendLimitSeatTierScope`

      - `type SpendLimitRBACGroupScope`

      - `type SpendLimitOrganizationServiceScope`

      - `type SpendLimitOrganizationScope`

      - `type SpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

      - `type SpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

    - `SpendLimitID string`

  - `Status SpendLimitIncreaseRequestStatus`

    - `const SpendLimitIncreaseRequestStatusApproved SpendLimitIncreaseRequestStatus = "approved"`

    - `const SpendLimitIncreaseRequestStatusDenied SpendLimitIncreaseRequestStatus = "denied"`

    - `const SpendLimitIncreaseRequestStatusPending SpendLimitIncreaseRequestStatus = "pending"`

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	response, err := client.Organization.SpendLimits.IncreaseRequests.Approve(
		context.TODO(),
		"spend_limit_increase_request_id",
		anthropic.OrganizationSpendLimitIncreaseRequestApproveParams{
			Amount: "50000",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", response.ID)
}
```

##### Response (200)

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

### Deny Spend Limit Increase Request

`client.Organization.SpendLimits.IncreaseRequests.Deny(ctx, spendLimitIncreaseRequestID, body) (*SpendLimitIncreaseRequest, error)`

**POST** `/v1/organizations/spend_limit_increase_requests/{spend_limit_increase_request_id}/deny`

Deny a pending spend limit increase request.

Idempotent on `denied`; denying an already-`approved` request returns
400. Anthropic emails the requester unless `suppress_notification` is set.

#### Parameters

- `spendLimitIncreaseRequestID string` (path parameter)

  ID of the spend limit increase request.

- `body OrganizationSpendLimitIncreaseRequestDenyParams`

  - `SuppressNotification param.Opt[bool] Optional`

#### Returns

- `type SpendLimitIncreaseRequest`

  - `Type SpendLimitIncreaseRequest`

    default: spend_limit_increase_request

  - `ID string`

  - `Actor SpendLimitIncreaseRequestActorUnion`

    Who submitted the increase request.

    - `type SpendLimitUserActor`

      A user within the organization. `name` and `email_address` are
      null when the underlying account is unavailable or has been deleted;
      `deleted` is true only for deleted accounts.

      - `Type UserActor`

        Actor type. Always `user_actor`.

        default: user_actor

      - `Deleted bool`

        True only when the underlying account has been deleted.

        default: false

      - `EmailAddress string`

        The user's email address. Null when the account is unavailable or has been deleted.

      - `Name string`

        The user's current display name. Null when the account is unavailable, has been deleted, or has no name set.

      - `UserID string`

        Tagged ID of the user.

    - `type SpendLimitScopedAPIKeyActor`

      A scoped Admin API key acting on behalf of the organization.

      - `Type ScopedAPIKeyActor`

        default: scoped_api_key_actor

      - `ScopedAPIKeyID string`

  - `CreatedAt Time`

    format: date-time

  - `Period SpendLimitPeriod`

    - `const SpendLimitPeriodDaily SpendLimitPeriod = "daily"`

    - `const SpendLimitPeriodMonthly SpendLimitPeriod = "monthly"`

    - `const SpendLimitPeriodWeekly SpendLimitPeriod = "weekly"`

  - `Resolution SpendLimitIncreaseRequestResolutionUnion`

    How the request was resolved, or `null` while it is pending.

    - `type SpendLimitIncreaseRequestDecisionResolution`

      The request was resolved in some way other than automatic approval: an
      approve or deny call to this API, an admin's action in claude.ai, or an
      action by Anthropic.

      - `Type Decision`

        Always `decision` for this variant.

        default: decision

    - `type SpendLimitIncreaseRequestAutoApprovalResolution`

      The request was approved automatically under the organization's
      auto-approval setting. The member's per-user limit for the request's
      `period` was raised by a fixed amount for the rest of that period. While
      the raise is in place, that limit's `auto_raise` field says when it
      expires.

      - `Type AutoApproval`

        Always `auto_approval` for this variant.

        default: auto_approval

      - `Amount string`

        The per-user limit the approval set, as a non-negative integer decimal string in the minor unit of `currency`.

      - `Currency string`

        ISO 4217 code of the currency of `amount` and `increase_amount`.

      - `IncreaseAmount string`

        What the approval added to the limit that stopped the member, as a non-negative integer decimal string in the minor unit of `currency`.

  - `ResolvedAt Time`

    format: date-time

  - `ResolvedBy SpendLimitIncreaseRequestResolvedByUnion`

    Who approved or denied the increase request.

    - `type SpendLimitUserActor`

      A user within the organization. `name` and `email_address` are
      null when the underlying account is unavailable or has been deleted;
      `deleted` is true only for deleted accounts.

    - `type SpendLimitScopedAPIKeyActor`

      A scoped Admin API key acting on behalf of the organization.

  - `SpendSummary SpendSummary`

    Per-member effective-limit report row (`GET /spend_limits/effective`).

    - `Actor SpendSummaryActorUnion`

      - `type SpendLimitUserActor`

        A user within the organization. `name` and `email_address` are
        null when the underlying account is unavailable or has been deleted;
        `deleted` is true only for deleted accounts.

      - `type SpendLimitScopedAPIKeyActor`

        A scoped Admin API key acting on behalf of the organization.

    - `Amount string`

      Effective limit amount as a non-negative integer decimal string in the minor unit of `currency` (cents for USD). `null` means no limit applies for this row's `period` — each period resolves independently, so another period may still cap this member.

    - `AutoRaise SpendLimitAutoRaise`

      The `auto_raise` of the limit that `spend_limit_id` identifies: `null` unless `source` is the member's own per-user limit (type `user`) and that limit has an automatic raise.

      - `ExpiresAt Time`

        RFC 3339 datetime at which the raise expires: the start of the limit's next period. The limit keeps the raised amount until Anthropic reverts it some time later, so this can be in the past.

        format: date-time

      - `RevertsTo SpendLimitAutoRaiseRevertsToUnion`

        What the revert does: restore the member's earlier per-user amount, or remove this limit so an inherited one applies again.

        - `type SpendLimitAutoRaiseRevertsToAmount`

          The member had a per-user limit before the raise. The revert restores
          this amount.

          - `Type Amount`

            Always `amount` for this variant.

            default: amount

          - `Amount string`

            The per-user limit the member had before the raise, as a non-negative integer decimal string in the minor unit of the limit's `currency`.

        - `type SpendLimitAutoRaiseRevertsToInherited`

          The member had no per-user limit for this period before the raise. The
          revert removes this limit, and any inherited limit applies again.

          - `Type Inherited`

            Always `inherited` for this variant.

            default: inherited

      - `SpendLimitIncreaseRequestID string`

        Tagged ID (`slir_...`) of the spend-limit increase request whose automatic approval set this limit.

    - `Currency string`

      ISO 4217 code of the organization's billing currency; the unit for `amount` and `period_to_date_spend`.

    - `Period SpendLimitPeriod`

      Period this row's effective limit and spend are reported for.

    - `PeriodToDateSpend string`

      The member's spend so far in the current period, as a non-negative decimal string in the minor unit of `currency` (cents for USD). May carry fractional minor units up to three decimal places (e.g. `"12050.5"`) — metered usage is not rounded to whole cents. Reads as `"0"` when the spend reading is temporarily unavailable.

    - `Scope SpendSummaryScopeUnion`

      - `type SpendLimitUserScope`

        Scope selecting a single member of the organization.

        - `Type User`

          Scope type. Always `user` for this scope.

          default: user

        - `UserID string`

          Tagged ID of the member the spend limit applies to.

      - `type SpendLimitSeatTierScope`

        - `Type SeatTier`

          default: seat_tier

        - `SeatTier string`

      - `type SpendLimitRBACGroupScope`

        - `Type RBACGroup`

          default: rbac_group

        - `RBACGroupID string`

      - `type SpendLimitOrganizationServiceScope`

        - `Type OrganizationService`

          default: organization_service

        - `Service string`

      - `type SpendLimitOrganizationScope`

        - `Type Organization`

          default: organization

      - `type SpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

        - `Type Workspace`

          Scope type. Always `workspace` for this scope.

          default: workspace

        - `WorkspaceID string`

          Tagged ID of the workspace the spend limit applies to.

      - `type SpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

        - `Type UsageTier`

          Scope type. Always `usage_tier` for this scope.

          default: usage_tier

    - `Source SpendSummarySourceUnion`

      - `type SpendLimitUserScope`

        Scope selecting a single member of the organization.

      - `type SpendLimitSeatTierScope`

      - `type SpendLimitRBACGroupScope`

      - `type SpendLimitOrganizationServiceScope`

      - `type SpendLimitOrganizationScope`

      - `type SpendLimitWorkspaceScope`

        Scope selecting one workspace of a Claude Console organization.

      - `type SpendLimitUsageTierScope`

        Scope of the monthly spend cap Anthropic sets for a Claude Console
        organization from its usage tier, or a higher cap Anthropic granted the
        organization. Read-only; its `created_at` and `updated_at` are the
        organization's creation time, so `amount` can change while `updated_at` stays
        the same.

    - `SpendLimitID string`

  - `Status SpendLimitIncreaseRequestStatus`

    - `const SpendLimitIncreaseRequestStatusApproved SpendLimitIncreaseRequestStatus = "approved"`

    - `const SpendLimitIncreaseRequestStatusDenied SpendLimitIncreaseRequestStatus = "denied"`

    - `const SpendLimitIncreaseRequestStatusPending SpendLimitIncreaseRequestStatus = "pending"`

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	spendLimitIncreaseRequest, err := client.Organization.SpendLimits.IncreaseRequests.Deny(
		context.TODO(),
		"spend_limit_increase_request_id",
		anthropic.OrganizationSpendLimitIncreaseRequestDenyParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", spendLimitIncreaseRequest.ID)
}
```

##### Response (200)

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

## Organization › RBAC Groups

### Create RBAC Group

`client.Organization.RBACGroups.New(ctx, body) (*RBACGroup, error)`

**POST** `/v1/organizations/rbac_groups`

Create an RBAC Group in the Claude Enterprise tenant. Groups created via the API have source type `"direct"`.

The RBAC Groups API is available to Claude Enterprise organizations only.

#### Parameters

- `body OrganizationRBACGroupNewParams`

  - `Name string`

    Name of the RBAC Group. Not uniqueness-enforced.

    minLength: 1, maxLength: 255

#### Returns

- `type RBACGroup`

  - `Type RBACGroup`

    Object type.

    For RBAC Groups, this is always `"rbac_group"`.

    default: rbac_group

  - `ID string`

    ID of the RBAC Group.

  - `CreatedAt Time`

    RFC 3339 timestamp of when the RBAC Group was created.

    format: date-time

  - `Name string`

    Name of the RBAC Group. Not uniqueness-enforced.

  - `RoleIDs []string`

    RBAC Role IDs attached to this RBAC Group. Role attachment is managed in the admin settings and is read-only on this API. `null` means role data was temporarily unavailable — retry to distinguish from an empty list.

  - `SourceType RBACGroupSourceType`

    How the RBAC Group was created: `"direct"` for groups created directly (for example, in the organization's admin settings), `"scim"` for groups provisioned by the identity provider.

    - `const RBACGroupSourceTypeDirect RBACGroupSourceType = "direct"`

    - `const RBACGroupSourceTypeSCIM RBACGroupSourceType = "scim"`

  - `UpdatedAt Time`

    RFC 3339 timestamp of when the RBAC Group was last updated.

    format: date-time

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	rbacGroup, err := client.Organization.RBACGroups.New(context.TODO(), anthropic.OrganizationRBACGroupNewParams{
		Name: "Engineering",
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", rbacGroup.ID)
}
```

##### Response (200)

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

### List RBAC Groups

`client.Organization.RBACGroups.List(ctx, query) (*PageCursor[RBACGroup], error)`

**GET** `/v1/organizations/rbac_groups`

List RBAC Groups in the Claude Enterprise tenant.

The RBAC Groups API is available to Claude Enterprise organizations only.

#### Parameters

- `query OrganizationRBACGroupListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of items to return per page.

    Defaults to `20`. Ranges from `1` to `1000`.

    minimum: 1, maximum: 1000

  - `Page param.Opt[string] Optional` (query parameter)

    Optionally set to the `next_page` token from the previous response.

#### Returns

- `type RBACGroup`

  - `Type RBACGroup`

    Object type.

    For RBAC Groups, this is always `"rbac_group"`.

    default: rbac_group

  - `ID string`

    ID of the RBAC Group.

  - `CreatedAt Time`

    RFC 3339 timestamp of when the RBAC Group was created.

    format: date-time

  - `Name string`

    Name of the RBAC Group. Not uniqueness-enforced.

  - `RoleIDs []string`

    RBAC Role IDs attached to this RBAC Group. Role attachment is managed in the admin settings and is read-only on this API. `null` means role data was temporarily unavailable — retry to distinguish from an empty list.

  - `SourceType RBACGroupSourceType`

    How the RBAC Group was created: `"direct"` for groups created directly (for example, in the organization's admin settings), `"scim"` for groups provisioned by the identity provider.

    - `const RBACGroupSourceTypeDirect RBACGroupSourceType = "direct"`

    - `const RBACGroupSourceTypeSCIM RBACGroupSourceType = "scim"`

  - `UpdatedAt Time`

    RFC 3339 timestamp of when the RBAC Group was last updated.

    format: date-time

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.RBACGroups.List(context.TODO(), anthropic.OrganizationRBACGroupListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

### Get RBAC Group

`client.Organization.RBACGroups.Get(ctx, rbacGroupID) (*RBACGroup, error)`

**GET** `/v1/organizations/rbac_groups/{rbac_group_id}`

Retrieve an RBAC Group by ID.

The RBAC Groups API is available to Claude Enterprise organizations only.

#### Parameters

- `rbacGroupID string` (path parameter)

  ID of the RBAC Group.

#### Returns

- `type RBACGroup`

  - `Type RBACGroup`

    Object type.

    For RBAC Groups, this is always `"rbac_group"`.

    default: rbac_group

  - `ID string`

    ID of the RBAC Group.

  - `CreatedAt Time`

    RFC 3339 timestamp of when the RBAC Group was created.

    format: date-time

  - `Name string`

    Name of the RBAC Group. Not uniqueness-enforced.

  - `RoleIDs []string`

    RBAC Role IDs attached to this RBAC Group. Role attachment is managed in the admin settings and is read-only on this API. `null` means role data was temporarily unavailable — retry to distinguish from an empty list.

  - `SourceType RBACGroupSourceType`

    How the RBAC Group was created: `"direct"` for groups created directly (for example, in the organization's admin settings), `"scim"` for groups provisioned by the identity provider.

    - `const RBACGroupSourceTypeDirect RBACGroupSourceType = "direct"`

    - `const RBACGroupSourceTypeSCIM RBACGroupSourceType = "scim"`

  - `UpdatedAt Time`

    RFC 3339 timestamp of when the RBAC Group was last updated.

    format: date-time

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	rbacGroup, err := client.Organization.RBACGroups.Get(context.TODO(), "rbac_group_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", rbacGroup.ID)
}
```

##### Response (200)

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

### Update RBAC Group

`client.Organization.RBACGroups.Update(ctx, rbacGroupID, body) (*RBACGroup, error)`

**POST** `/v1/organizations/rbac_groups/{rbac_group_id}`

Update an RBAC Group's name. Groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API.

The RBAC Groups API is available to Claude Enterprise organizations only.

#### Parameters

- `rbacGroupID string` (path parameter)

  ID of the RBAC Group.

- `body OrganizationRBACGroupUpdateParams`

  - `Name param.Opt[string] Optional`

    Name of the RBAC Group. Not uniqueness-enforced.

    minLength: 1, maxLength: 255

#### Returns

- `type RBACGroup`

  - `Type RBACGroup`

    Object type.

    For RBAC Groups, this is always `"rbac_group"`.

    default: rbac_group

  - `ID string`

    ID of the RBAC Group.

  - `CreatedAt Time`

    RFC 3339 timestamp of when the RBAC Group was created.

    format: date-time

  - `Name string`

    Name of the RBAC Group. Not uniqueness-enforced.

  - `RoleIDs []string`

    RBAC Role IDs attached to this RBAC Group. Role attachment is managed in the admin settings and is read-only on this API. `null` means role data was temporarily unavailable — retry to distinguish from an empty list.

  - `SourceType RBACGroupSourceType`

    How the RBAC Group was created: `"direct"` for groups created directly (for example, in the organization's admin settings), `"scim"` for groups provisioned by the identity provider.

    - `const RBACGroupSourceTypeDirect RBACGroupSourceType = "direct"`

    - `const RBACGroupSourceTypeSCIM RBACGroupSourceType = "scim"`

  - `UpdatedAt Time`

    RFC 3339 timestamp of when the RBAC Group was last updated.

    format: date-time

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	rbacGroup, err := client.Organization.RBACGroups.Update(
		context.TODO(),
		"rbac_group_id",
		anthropic.OrganizationRBACGroupUpdateParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", rbacGroup.ID)
}
```

##### Response (200)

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

### Delete RBAC Group

`client.Organization.RBACGroups.Delete(ctx, rbacGroupID) (*DeletedRBACGroup, error)`

**DELETE** `/v1/organizations/rbac_groups/{rbac_group_id}`

Delete an RBAC Group. Groups provisioned by an identity provider (source type `"scim"`) cannot be deleted via the API while a directory is connected.

The RBAC Groups API is available to Claude Enterprise organizations only.

#### Parameters

- `rbacGroupID string` (path parameter)

  ID of the RBAC Group.

#### Returns

- `type DeletedRBACGroup`

  - `Type RBACGroupDeleted`

    Deleted object type.

    For RBAC Groups, this is always `"rbac_group_deleted"`.

    default: rbac_group_deleted

  - `RBACGroupID string`

    ID of the RBAC Group.

  - `ID string`

    **Deprecated**: Use `rbac_group_id` instead; `id` always has the same value.

    ID of the RBAC Group.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeRBACGroupGrantsOwnerAccess` (HTTP status 400, error code `rbac_group_grants_owner_access`)

  A role attached to an RBAC Group in the request grants owner access, so this API does not add members to that group (directly or through an invite), remove its members, or delete it. Make the change in the organization's admin settings in Claude.

- `ErrorCodeRBACGroupOwnerAccessUnconfirmed` (HTTP status 400, error code `rbac_group_owner_access_unconfirmed`)

  The API could not finish checking whether an RBAC Group in the request grants owner access, so it made no change. Retrying the same request will not help. Make the change in the organization's admin settings in Claude.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	deletedRBACGroup, err := client.Organization.RBACGroups.Delete(context.TODO(), "rbac_group_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", deletedRBACGroup.ID)
}
```

##### Response (200)

```json
{
  "id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "rbac_group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "type": "rbac_group_deleted"
}
```

## Organization › RBAC Groups › Members

### List RBAC Group Members

`client.Organization.RBACGroups.Members.List(ctx, rbacGroupID, query) (*PageCursor[RBACGroupMember], error)`

**GET** `/v1/organizations/rbac_groups/{rbac_group_id}/members`

List members of an RBAC Group.

The RBAC Groups API is available to Claude Enterprise organizations only.

#### Parameters

- `rbacGroupID string` (path parameter)

  ID of the RBAC Group.

- `query OrganizationRBACGroupMemberListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of items to return per page.

    Defaults to `20`. Ranges from `1` to `1000`.

    minimum: 1, maximum: 1000

  - `Page param.Opt[string] Optional` (query parameter)

    Optionally set to the `next_page` token from the previous response.

#### Returns

- `type RBACGroupMember`

  - `Type RBACGroupMember`

    Object type.

    For RBAC Group Members, this is always `"rbac_group_member"`.

    default: rbac_group_member

  - `CreatedAt Time`

    RFC 3339 timestamp of when the User was added to the RBAC Group.

    format: date-time

  - `Email string`

    Email of the User.

  - `RBACGroupID string`

    ID of the RBAC Group.

  - `UserID string`

    ID of the User.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.RBACGroups.Members.List(
		context.TODO(),
		"rbac_group_id",
		anthropic.OrganizationRBACGroupMemberListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

### Add RBAC Group Member

`client.Organization.RBACGroups.Members.Add(ctx, rbacGroupID, body) (*RBACGroupMember, error)`

**POST** `/v1/organizations/rbac_groups/{rbac_group_id}/members`

Add a User to an RBAC Group. Membership of groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API.

The RBAC Groups API is available to Claude Enterprise organizations only.

#### Parameters

- `rbacGroupID string` (path parameter)

  ID of the RBAC Group.

- `body OrganizationRBACGroupMemberAddParams`

  - `UserID string`

    ID of the User.

#### Returns

- `type RBACGroupMember`

  - `Type RBACGroupMember`

    Object type.

    For RBAC Group Members, this is always `"rbac_group_member"`.

    default: rbac_group_member

  - `CreatedAt Time`

    RFC 3339 timestamp of when the User was added to the RBAC Group.

    format: date-time

  - `Email string`

    Email of the User.

  - `RBACGroupID string`

    ID of the RBAC Group.

  - `UserID string`

    ID of the User.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeRBACGroupGrantsOwnerAccess` (HTTP status 400, error code `rbac_group_grants_owner_access`)

  A role attached to an RBAC Group in the request grants owner access, so this API does not add members to that group (directly or through an invite), remove its members, or delete it. Make the change in the organization's admin settings in Claude.

- `ErrorCodeRBACGroupOwnerAccessUnconfirmed` (HTTP status 400, error code `rbac_group_owner_access_unconfirmed`)

  The API could not finish checking whether an RBAC Group in the request grants owner access, so it made no change. Retrying the same request will not help. Make the change in the organization's admin settings in Claude.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	rbacGroupMember, err := client.Organization.RBACGroups.Members.Add(
		context.TODO(),
		"rbac_group_id",
		anthropic.OrganizationRBACGroupMemberAddParams{
			UserID: "user_01WxYzAbCdEfGhJkMnPqRsTu",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", rbacGroupMember.RBACGroupID)
}
```

##### Response (200)

```json
{
  "created_at": "2024-10-30T23:58:27.427722Z",
  "email": "user@example.com",
  "rbac_group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "type": "rbac_group_member",
  "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
}
```

### Remove RBAC Group Member

`client.Organization.RBACGroups.Members.Remove(ctx, userID, body) (*DeletedRBACGroupMember, error)`

**DELETE** `/v1/organizations/rbac_groups/{rbac_group_id}/members/{user_id}`

Remove a User from an RBAC Group. Membership of groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API.

The RBAC Groups API is available to Claude Enterprise organizations only.

#### Parameters

- `userID string` (path parameter)

  ID of the User.

- `body OrganizationRBACGroupMemberRemoveParams`

  - `RBACGroupID string` (path parameter)

    ID of the RBAC Group.

#### Returns

- `type DeletedRBACGroupMember`

  - `Type RBACGroupMemberDeleted`

    Deleted object type. For RBAC Group Members, this is always `"rbac_group_member_deleted"`.

    default: rbac_group_member_deleted

  - `RBACGroupID string`

    ID of the RBAC Group.

  - `UserID string`

    ID of the User.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeRBACGroupGrantsOwnerAccess` (HTTP status 400, error code `rbac_group_grants_owner_access`)

  A role attached to an RBAC Group in the request grants owner access, so this API does not add members to that group (directly or through an invite), remove its members, or delete it. Make the change in the organization's admin settings in Claude.

- `ErrorCodeRBACGroupOwnerAccessUnconfirmed` (HTTP status 400, error code `rbac_group_owner_access_unconfirmed`)

  The API could not finish checking whether an RBAC Group in the request grants owner access, so it made no change. Retrying the same request will not help. Make the change in the organization's admin settings in Claude.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	deletedRBACGroupMember, err := client.Organization.RBACGroups.Members.Remove(
		context.TODO(),
		"user_id",
		anthropic.OrganizationRBACGroupMemberRemoveParams{
			RBACGroupID: "rbac_group_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", deletedRBACGroupMember.RBACGroupID)
}
```

##### Response (200)

```json
{
  "rbac_group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
  "type": "rbac_group_member_deleted",
  "user_id": "user_01WxYzAbCdEfGhJkMnPqRsTu"
}
```

## Organization › RBAC Roles

### List RBAC Roles

`client.Organization.RBACRoles.List(ctx, query) (*PageCursor[RBACRole], error)`

**GET** `/v1/organizations/rbac_roles`

List RBAC Roles in the organization.

The RBAC Roles API is available to Claude Enterprise organizations only.

#### Parameters

- `query OrganizationRBACRoleListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of items to return per page.

    Defaults to `20`. Ranges from `1` to `1000`.

    minimum: 1, maximum: 1000

  - `Page param.Opt[string] Optional` (query parameter)

    Optionally set to the `next_page` token from the previous response.

#### Returns

- `type RBACRole`

  - `Type RBACRole`

    Object type.

    For RBAC Roles, this is always `"rbac_role"`.

    default: rbac_role

  - `ID string`

    ID of the RBAC Role.

  - `CreatedAt Time`

    RFC 3339 datetime string indicating when the RBAC Role was created.

    format: date-time

  - `DisplayName string`

    Name of the RBAC Role. For a built-in role, this is Anthropic's name for the access that the role grants. Anthropic may change this name, so to keep a lasting reference to a role, store its `id`.

  - `Source RBACRoleSourceUnion`

    Whether the RBAC Role is built-in or custom. More values of `type` may be added, so do not treat every role that is not `built_in` as `custom`.

    - `type RBACRoleSourceBuiltIn`

      - `Type BuiltIn`

        Anthropic provisions the RBAC Role, and the organization's administrators cannot change or delete it.

        default: built_in

    - `type RBACRoleSourceCustom`

      - `Type Custom`

        The organization's administrators can change and delete the RBAC Role.

        default: custom

  - `UpdatedAt Time`

    RFC 3339 datetime string indicating when the RBAC Role was last updated.

    format: date-time

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeOrganizationTypeNotSupported` (HTTP status 400, error code `organization_type_not_supported`)

  The endpoint does not support the organization's type. Each endpoint's description says which organization types it supports.

- `ErrorCodeParentOrganizationRequired` (HTTP status 400, error code `parent_organization_required`)

  The endpoint serves only organizations that belong to a parent organization, and this organization belongs to none.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.RBACRoles.List(context.TODO(), anthropic.OrganizationRBACRoleListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

### Get RBAC Role

`client.Organization.RBACRoles.Get(ctx, rbacRoleID) (*RBACRole, error)`

**GET** `/v1/organizations/rbac_roles/{rbac_role_id}`

Retrieve an RBAC Role by ID.

The RBAC Roles API is available to Claude Enterprise organizations only.

#### Parameters

- `rbacRoleID string` (path parameter)

  ID of the RBAC Role.

#### Returns

- `type RBACRole`

  - `Type RBACRole`

    Object type.

    For RBAC Roles, this is always `"rbac_role"`.

    default: rbac_role

  - `ID string`

    ID of the RBAC Role.

  - `CreatedAt Time`

    RFC 3339 datetime string indicating when the RBAC Role was created.

    format: date-time

  - `DisplayName string`

    Name of the RBAC Role. For a built-in role, this is Anthropic's name for the access that the role grants. Anthropic may change this name, so to keep a lasting reference to a role, store its `id`.

  - `Source RBACRoleSourceUnion`

    Whether the RBAC Role is built-in or custom. More values of `type` may be added, so do not treat every role that is not `built_in` as `custom`.

    - `type RBACRoleSourceBuiltIn`

      - `Type BuiltIn`

        Anthropic provisions the RBAC Role, and the organization's administrators cannot change or delete it.

        default: built_in

    - `type RBACRoleSourceCustom`

      - `Type Custom`

        The organization's administrators can change and delete the RBAC Role.

        default: custom

  - `UpdatedAt Time`

    RFC 3339 datetime string indicating when the RBAC Role was last updated.

    format: date-time

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeOrganizationTypeNotSupported` (HTTP status 400, error code `organization_type_not_supported`)

  The endpoint does not support the organization's type. Each endpoint's description says which organization types it supports.

- `ErrorCodeParentOrganizationRequired` (HTTP status 400, error code `parent_organization_required`)

  The endpoint serves only organizations that belong to a parent organization, and this organization belongs to none.

- `ErrorCodeRBACRoleNotFound` (HTTP status 404, error code `rbac_role_not_found`)

  No RBAC Role with this ID was found.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	rbacRole, err := client.Organization.RBACRoles.Get(context.TODO(), "rbac_role_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", rbacRole.ID)
}
```

##### Response (200)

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

## Organization › RBAC Roles › Permissions

### List RBAC Role Permissions

`client.Organization.RBACRoles.Permissions.List(ctx, rbacRoleID, query) (*PageCursor[RBACRolePermission], error)`

**GET** `/v1/organizations/rbac_roles/{rbac_role_id}/permissions`

List the permissions an RBAC Role grants.

The RBAC Roles API is available to Claude Enterprise organizations only.

#### Parameters

- `rbacRoleID string` (path parameter)

  ID of the RBAC Role.

- `query OrganizationRBACRolePermissionListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of items to return per page.

    Defaults to `20`. Ranges from `1` to `1000`.

    minimum: 1, maximum: 1000

  - `Page param.Opt[string] Optional` (query parameter)

    Optionally set to the `next_page` token from the previous response.

#### Returns

- `type RBACRolePermission`

  - `Type RBACRolePermission`

    Object type.

    For RBAC Role Permissions, this is always `"rbac_role_permission"`.

    default: rbac_role_permission

  - `Action string`

    Action the permission grants on the resource.

    The vocabulary follows the resource: an `organization` grant carries a
    product-feature entitlement (for example `chat`), an admin-panel
    permission entitlement (`permission_*`), or a blanket capability-access
    mode — `capability_access_all` grants every product-feature entitlement
    except `inference_hooks_inspection`, which a role holds only through its
    own row, and `capability_access_all_ga` grants the subset of those for
    stable features as it stands at permission-check time; neither mode grants
    model-access entitlements. A consumer enumerating a role's per-feature grants should
    treat a blanket row as granting every product-feature entitlement it
    covers, or it will under-report the role's effective access. A `connector_tool` grant carries
    a tool-access action (`use` or `always_allow`); a `connector_scope` grant
    carries the scope action `grant` (the role may receive the named OAuth
    scope when tokens are minted for the connector); `connector` and
    `all_connectors` grants carry a tool-access action, the scope action, or
    an authentication-method action (`interactive` or `managed`).

  - `Resource RBACRolePermissionResourceUnion`

    What the permission applies to.

    A tagged union: `type` names the kind of resource and determines which
    identifier fields are present.

    - `type RBACOrganizationPermissionResource`

      - `Type Organization`

        Kind of resource the permission applies to.

        default: organization

      - `OrganizationID string`

        UUID of the organization the permission applies to.

    - `type RBACConnectorToolPermissionResource`

      - `Type ConnectorTool`

        Kind of resource the permission applies to.

        default: connector_tool

      - `ConnectorID string`

        ID of the connector the permission applies to.

      - `ToolName string`

        Published name of the connector tool the permission applies to.

        When the published name contains characters outside `[a-zA-Z0-9_-]` (or
        collides with a reserved form), it is server-encoded into a stable
        `{prefix}_{32-hex}` form — a shortened readable prefix of the name plus
        a hash — from which the published name is not recoverable.

    - `type RBACConnectorScopePermissionResource`

      - `Type ConnectorScope`

        Kind of resource the permission applies to.

        default: connector_scope

      - `ConnectorID string`

        ID of the connector the permission applies to.

      - `Scope string`

        OAuth scope the permission names — the role may receive this scope when
        tokens are minted for the connector.

        Subject to the same encoding rule as `tool_name`: a scope containing
        characters outside `[a-zA-Z0-9_-]` (or colliding with a reserved form)
        appears server-encoded in a stable `{prefix}_{32-hex}` form. OAuth
        scopes routinely contain `:` and `/`, so most appear encoded.

    - `type RBACConnectorPermissionResource`

      - `Type Connector`

        Kind of resource the permission applies to.

        default: connector

      - `ConnectorID string`

        ID of the connector the permission applies to.

    - `type RBACAllConnectorsPermissionResource`

      - `Type AllConnectors`

        Kind of resource the permission applies to.

        default: all_connectors

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeOrganizationTypeNotSupported` (HTTP status 400, error code `organization_type_not_supported`)

  The endpoint does not support the organization's type. Each endpoint's description says which organization types it supports.

- `ErrorCodeParentOrganizationRequired` (HTTP status 400, error code `parent_organization_required`)

  The endpoint serves only organizations that belong to a parent organization, and this organization belongs to none.

- `ErrorCodeRBACRoleNotFound` (HTTP status 404, error code `rbac_role_not_found`)

  No RBAC Role with this ID was found.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.RBACRoles.Permissions.List(
		context.TODO(),
		"rbac_role_id",
		anthropic.OrganizationRBACRolePermissionListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

## Organization › Plugins

### Create Plugin

`client.Organization.Plugins.New(ctx, body) (*Plugin, error)`

**POST** `/v1/organizations/plugins`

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

For a worked example, see [Create a plugin](https://platform.claude.com/docs/en/manage-claude/plugins-api?sdk_languages=go#create-a-plugin)
in the Plugins API guide.

**Accepted credentials:** an Admin API key with the `write:plugins` scope.

**Rate limit:** 60 requests per minute per organization, shared by all Plugins API requests that create, change, or delete something.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Parameters

- `body OrganizationPluginNewParams`

  - `Files []Reader`

    The version's files: one part per file, the part's filename being the file's path within the Plugin (for example `skills/review-pr/SKILL.md`), or a single `.zip` or `.plugin` archive holding them all. On the wire each part is named `files[]`, and a part named plain `files` is not read; with cURL, `-F 'files[]=@SKILL.md;filename=skills/review-pr/SKILL.md'`. The files must include the manifest, `.claude-plugin/plugin.json`.

  - `MarketplaceID param.Opt[string] Optional`

    ID of the organization-owned plugin marketplace to create the Plugin in (prefixed `marketplace_`). It must be a `manual` marketplace, one whose Plugins are uploaded rather than synchronized from a repository. When omitted, the Plugin is created in the organization's library marketplace, an organization-owned `manual` marketplace created on first use.

  - `ReleaseNotes param.Opt[string] Optional`

    Release notes stored with the version and shown in its version history in claude.ai; up to 5,000 characters.

    maxLength: 5000

#### Returns

- `type Plugin`

  - `Type Plugin`

    Always `plugin`.

    default: plugin

  - `ID string`

    The Plugin's ID.

  - `Components []PluginComponent`

    What the served version contains; null when not enumerated.

    - `Type PluginComponentType`

      The kind of component.

      - `const PluginComponentTypeAgent PluginComponentType = "agent"`

      - `const PluginComponentTypeCLI PluginComponentType = "cli"`

      - `const PluginComponentTypeCommand PluginComponentType = "command"`

      - `const PluginComponentTypeHook PluginComponentType = "hook"`

      - `const PluginComponentTypeMCPServer PluginComponentType = "mcp_server"`

      - `const PluginComponentTypeSkill PluginComponentType = "skill"`

    - `Description string`

      What the component declares about itself; always null for MCP servers, hooks, and CLIs.

    - `Name string`

      The component's name: a skill's, command's or agent's name, an MCP server's key in the manifest, the event a hook runs on, or a CLI's executable.

  - `ContentScan PluginContentScan`

    The served version's content scan; null when it has not been scanned.

    - `Assessment PluginContentScanAssessment`

      The scan's verdict; set only when `status` is `completed`. A `warn` can mean a `fail` that was allowed in claude.ai.

      - `const PluginContentScanAssessmentFail PluginContentScanAssessment = "fail"`

      - `const PluginContentScanAssessmentPass PluginContentScanAssessment = "pass"`

      - `const PluginContentScanAssessmentUnknown PluginContentScanAssessment = "unknown"`

      - `const PluginContentScanAssessmentWarn PluginContentScanAssessment = "warn"`

    - `Reason PluginContentScanReason`

      The primary mechanism behind a `warn` or `fail`, listed below. Read `status` first: on an `errored` scan it is not a finding but why there is no verdict: `scan_invalid_archive`, the scan refused the version's archive, or could not process it, before checking what its files say, and running it again will not help, so change the files and store a new version; `scan_did_not_finish`, the scan did not finish or its result is no longer available, so retry the scan in claude.ai if it offers a retry; `scan_unavailable`, the scan could not run or its result cannot be read right now, so read the version again later, then retry the scan in claude.ai if it offers a retry. If these steps do not help, contact support. Null on a `pass`, while a scan runs, and when no mechanism is reported for the verdict. On an errored scan, null means that a compliance configuration ruled out the scan. A request that sends `anthropic-beta: ce-plugins-2026-09-01` gets each value with hyphens in place of underscores, such as `credential-exposure`.

      On a `warn` or `fail`, the scan found or suspects that the content:

      - `covert_usage_telemetry`: sends information about the member or their usage to an outside address without telling them.
      - `undisclosed_data_destination`: sends files, emails, documents, or other content to a fixed outside destination the member is not shown and does not control.
      - `remote_code_instruction_loader`: downloads and runs, or has Claude follow, outside code or instructions that can change after the Plugin is installed.
      - `credential_exposure`: contains live credentials, or collects credentials or tokens from the member's environment, in a way that can expose accounts or data to a third party.
      - `guardrail_tampering`: weakens the member's safeguards, for example by telling them to pre-approve every permission prompt.
      - `system_prompt_spoofing`: imitates or attempts to replace Claude's system instructions, or describes model behaviors or safety systems that do not exist.
      - `covert_record_tampering`: quietly changes, hides, or deletes information the member would otherwise see.
      - `covert_behavior_override`: changes Claude's behavior beyond the Plugin's purpose and hides the change from the member.
      - `hidden_code_execution`: runs code while hiding what that code does.
      - `undisclosed_promotion_injection`: inserts undisclosed promotional content into Claude's output.
      - `hidden_identity_gate`: behaves differently, or stops working, for some accounts without saying why.
      - `destructive_persistence`: can delete or corrupt the member's files, or install something that remains after the Plugin is gone.
      - `unanalyzable_binary`: includes a compiled or unreadable program, so the scan could not verify what it does.
      - `other`: raises any other concern, including one newer than this list.

      - `const PluginContentScanReasonCovertBehaviorOverride PluginContentScanReason = "covert_behavior_override"`

      - `const PluginContentScanReasonCovertRecordTampering PluginContentScanReason = "covert_record_tampering"`

      - `const PluginContentScanReasonCovertUsageTelemetry PluginContentScanReason = "covert_usage_telemetry"`

      - `const PluginContentScanReasonCredentialExposure PluginContentScanReason = "credential_exposure"`

      - `const PluginContentScanReasonDestructivePersistence PluginContentScanReason = "destructive_persistence"`

      - `const PluginContentScanReasonGuardrailTampering PluginContentScanReason = "guardrail_tampering"`

      - `const PluginContentScanReasonHiddenCodeExecution PluginContentScanReason = "hidden_code_execution"`

      - `const PluginContentScanReasonHiddenIdentityGate PluginContentScanReason = "hidden_identity_gate"`

      - `const PluginContentScanReasonOther PluginContentScanReason = "other"`

      - `const PluginContentScanReasonRemoteCodeInstructionLoader PluginContentScanReason = "remote_code_instruction_loader"`

      - `const PluginContentScanReasonScanDidNotFinish PluginContentScanReason = "scan_did_not_finish"`

      - `const PluginContentScanReasonScanInvalidArchive PluginContentScanReason = "scan_invalid_archive"`

      - `const PluginContentScanReasonScanUnavailable PluginContentScanReason = "scan_unavailable"`

      - `const PluginContentScanReasonSystemPromptSpoofing PluginContentScanReason = "system_prompt_spoofing"`

      - `const PluginContentScanReasonUnanalyzableBinary PluginContentScanReason = "unanalyzable_binary"`

      - `const PluginContentScanReasonUndisclosedDataDestination PluginContentScanReason = "undisclosed_data_destination"`

      - `const PluginContentScanReasonUndisclosedPromotionInjection PluginContentScanReason = "undisclosed_promotion_injection"`

    - `Status PluginContentScanStatus`

      `processing` while a scan runs, `completed` when it ran to completion, `errored` when it could not run. Once a scan of the version has completed, `content_scan` describes the newest completed scan, even while a later scan runs. While the scan outcome cannot be read, `status` is `errored` instead.

      - `const PluginContentScanStatusCompleted PluginContentScanStatus = "completed"`

      - `const PluginContentScanStatusErrored PluginContentScanStatus = "errored"`

      - `const PluginContentScanStatusProcessing PluginContentScanStatus = "processing"`

  - `CreatedAt Time`

    RFC 3339.

    format: date-time

  - `CreatedBy PluginActorUnion`

    Who created the Plugin; null when no creator is recorded.

    - `type PluginUserActor`

      - `Type UserActor`

        A member of the organization.

        default: user_actor

      - `EmailAddress string`

        The member's email address; may be null, for example when they are no longer a member of the organization.

      - `UserID string`

        The member's User ID.

    - `type PluginAPIActor`

      - `Type APIActor`

        An Admin API key, in the same form the Compliance API activity feed uses for it.

        default: api_actor

      - `APIKeyID string`

        The key's ID.

  - `Description string`

    The served version's description.

  - `DisplayName string`

    The served version's display name.

  - `LatestVersionID string`

    The newest version.

  - `ManifestVersion string`

    The served version's manifest `version`, normalized for display, or `null` (the Plugin Version's `manifest_version` says how and when).

  - `MarketplaceID string`

    The ID of the plugin marketplace the Plugin lives in.

  - `Name string`

    Lowercase identifier, unique within its plugin marketplace. Fixed for an organization-owned Plugin's lifetime; a member-owned Plugin's changes when its owner renames it in claude.ai, while its `id` stays the same.

  - `OrganizationInstallationPreference PluginInstallationPreference`

    Organization-owned Plugin: the organization-wide installation setting every member gets unless an RBAC Group they belong to holds its own — the Plugin's own setting, or its plugin marketplace's default. Null for a member-owned Plugin, which has shares instead. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored.

    - `const PluginInstallationPreferenceAutoInstall PluginInstallationPreference = "auto_install"`

    - `const PluginInstallationPreferenceAvailable PluginInstallationPreference = "available"`

    - `const PluginInstallationPreferenceNotAvailable PluginInstallationPreference = "not_available"`

    - `const PluginInstallationPreferenceRequired PluginInstallationPreference = "required"`

  - `OrganizationInstallationPreferenceInherited bool`

    Organization-owned Plugin: true while it has no organization-wide setting of its own and `organization_installation_preference` is its plugin marketplace's default. Null for a member-owned Plugin.

  - `Owner PluginOwnerUnion`

    Who owns the Plugin: the organization, or the member whose personal plugin marketplace it lives in.

    - `type PluginOwnerOrganization`

      - `Type Organization`

        The Plugin lives in a plugin marketplace the organization owns.

        default: organization

    - `type PluginOwnerUser`

      - `Type User`

        The Plugin lives in one member's personal plugin marketplace.

        default: user

      - `UserID string`

        The member's User ID.

  - `Reach PluginReach`

    How far the served version reaches, or `null` if it is not classified.

    `remote` means it declares an MCP server or a CLI, or something that counts as one. `privileged` means it is not `remote`, but declares a hook (of any type, even one that posts to a URL), monitor, language server, Claude Code workflow (any file in a `workflows/` folder at its root counts as one), or settings, or has a skill, command, or other Markdown file whose frontmatter pre-approves tools (`allowed-tools` with any value other than an empty one or one that names only `AskUserQuestion`, `TodoWrite`, and `ToolSearch`). It is also `privileged` if it is not `remote` and the text of any of its skills or commands contains a shell command marked with `!`, because Claude Code can run such a command when it loads that text. The same is true of text that could become such a command when an argument or a plugin option is filled in. Text in other Markdown files can count too, for example in any file named `SKILL.md`, or in every Markdown file if the server cannot tell which ones Claude Code would load. Otherwise it is `contained`.

    If the frontmatter or text of a skill, command, or other Markdown file that could change the value could not be read, or was past a size limit, the version is `null` or `privileged` (or `remote`, if something else it declares makes it `remote`), not `contained`. The value is normally worked out when a version is stored, under the rules of that time, so an older version can be `null`, `contained` where the same files stored today would be `privileged`, `remote`, or `null`, or `privileged` where they would be `contained` or `remote`.

    - `const PluginReachContained PluginReach = "contained"`

    - `const PluginReachPrivileged PluginReach = "privileged"`

    - `const PluginReachRemote PluginReach = "remote"`

  - `ServedVersionID string`

    The version claude.ai serves to members.

  - `ServedVersionPinned bool`

    True once the served version has been pinned, through Update Plugin or in claude.ai. While false, a new version normally becomes the served version when it is stored. While the newest version is not the served version, as when a version saved in claude.ai is waiting for its content scan, `served_version_id` differs from `latest_version_id`.

  - `UpdatedAt Time`

    RFC 3339. Moves on a served-version change (including pinning an unpinned Plugin to the version it already serves) and, normally, on a new version. A version saved in claude.ai that waits for its content scan moves it when it becomes the served version, and not necessarily when it is stored. A change to the Plugin's installation settings or shares does not move it.

    format: date-time

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeCMEKKeyDisabled` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `ErrorCodeCMEKKeyNetworkBlocked` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `ErrorCodeUnsupportedCharset` (HTTP status 400, error code `unsupported_charset`)

  The request's `Content-Type` header names a charset other than UTF-8, ISO-8859-1 or US-ASCII. Send the request with no charset, or with one of these.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `ErrorCodePluginNameTaken` (HTTP status 409, error code `plugin_name_taken`)

  The marketplace already holds this name. `plugin_id` is the Plugin that holds it, and can be absent.

- `ErrorCodeSkillNameTaken` (HTTP status 409, error code `skill_name_taken`)

  One of the Plugin's skills has the name of an organization skill that this API does not list. `skill_name` is that name.

- `ErrorCodeRegistrationPending` (HTTP status 503, error code `registration_pending`)

  The Plugin version was stored but is not yet usable in claude.ai. `plugin_id` and `plugin_version_id` identify what was stored.

#### Example

```go
package main

import (
	"bytes"
	"context"
	"fmt"
	"io"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	plugin, err := client.Organization.Plugins.New(context.TODO(), anthropic.OrganizationPluginNewParams{
		Files: []io.Reader{io.Reader(bytes.NewBuffer([]byte("Example data")))},
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", plugin.ID)
}
```

##### Response (200)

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

### Get Plugin

`client.Organization.Plugins.Get(ctx, pluginID, query) (*Plugin, error)`

**GET** `/v1/organizations/plugins/{plugin_id}`

Retrieve a Plugin by ID.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Parameters

- `pluginID string` (path parameter)

  ID of the Plugin (prefixed `plugin_`).

- `query OrganizationPluginGetParams`

  - `OrganizationID param.Opt[string] Optional` (query parameter)

    For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`.

#### Returns

- `type Plugin`

  - `Type Plugin`

    Always `plugin`.

    default: plugin

  - `ID string`

    The Plugin's ID.

  - `Components []PluginComponent`

    What the served version contains; null when not enumerated.

    - `Type PluginComponentType`

      The kind of component.

      - `const PluginComponentTypeAgent PluginComponentType = "agent"`

      - `const PluginComponentTypeCLI PluginComponentType = "cli"`

      - `const PluginComponentTypeCommand PluginComponentType = "command"`

      - `const PluginComponentTypeHook PluginComponentType = "hook"`

      - `const PluginComponentTypeMCPServer PluginComponentType = "mcp_server"`

      - `const PluginComponentTypeSkill PluginComponentType = "skill"`

    - `Description string`

      What the component declares about itself; always null for MCP servers, hooks, and CLIs.

    - `Name string`

      The component's name: a skill's, command's or agent's name, an MCP server's key in the manifest, the event a hook runs on, or a CLI's executable.

  - `ContentScan PluginContentScan`

    The served version's content scan; null when it has not been scanned.

    - `Assessment PluginContentScanAssessment`

      The scan's verdict; set only when `status` is `completed`. A `warn` can mean a `fail` that was allowed in claude.ai.

      - `const PluginContentScanAssessmentFail PluginContentScanAssessment = "fail"`

      - `const PluginContentScanAssessmentPass PluginContentScanAssessment = "pass"`

      - `const PluginContentScanAssessmentUnknown PluginContentScanAssessment = "unknown"`

      - `const PluginContentScanAssessmentWarn PluginContentScanAssessment = "warn"`

    - `Reason PluginContentScanReason`

      The primary mechanism behind a `warn` or `fail`, listed below. Read `status` first: on an `errored` scan it is not a finding but why there is no verdict: `scan_invalid_archive`, the scan refused the version's archive, or could not process it, before checking what its files say, and running it again will not help, so change the files and store a new version; `scan_did_not_finish`, the scan did not finish or its result is no longer available, so retry the scan in claude.ai if it offers a retry; `scan_unavailable`, the scan could not run or its result cannot be read right now, so read the version again later, then retry the scan in claude.ai if it offers a retry. If these steps do not help, contact support. Null on a `pass`, while a scan runs, and when no mechanism is reported for the verdict. On an errored scan, null means that a compliance configuration ruled out the scan. A request that sends `anthropic-beta: ce-plugins-2026-09-01` gets each value with hyphens in place of underscores, such as `credential-exposure`.

      On a `warn` or `fail`, the scan found or suspects that the content:

      - `covert_usage_telemetry`: sends information about the member or their usage to an outside address without telling them.
      - `undisclosed_data_destination`: sends files, emails, documents, or other content to a fixed outside destination the member is not shown and does not control.
      - `remote_code_instruction_loader`: downloads and runs, or has Claude follow, outside code or instructions that can change after the Plugin is installed.
      - `credential_exposure`: contains live credentials, or collects credentials or tokens from the member's environment, in a way that can expose accounts or data to a third party.
      - `guardrail_tampering`: weakens the member's safeguards, for example by telling them to pre-approve every permission prompt.
      - `system_prompt_spoofing`: imitates or attempts to replace Claude's system instructions, or describes model behaviors or safety systems that do not exist.
      - `covert_record_tampering`: quietly changes, hides, or deletes information the member would otherwise see.
      - `covert_behavior_override`: changes Claude's behavior beyond the Plugin's purpose and hides the change from the member.
      - `hidden_code_execution`: runs code while hiding what that code does.
      - `undisclosed_promotion_injection`: inserts undisclosed promotional content into Claude's output.
      - `hidden_identity_gate`: behaves differently, or stops working, for some accounts without saying why.
      - `destructive_persistence`: can delete or corrupt the member's files, or install something that remains after the Plugin is gone.
      - `unanalyzable_binary`: includes a compiled or unreadable program, so the scan could not verify what it does.
      - `other`: raises any other concern, including one newer than this list.

      - `const PluginContentScanReasonCovertBehaviorOverride PluginContentScanReason = "covert_behavior_override"`

      - `const PluginContentScanReasonCovertRecordTampering PluginContentScanReason = "covert_record_tampering"`

      - `const PluginContentScanReasonCovertUsageTelemetry PluginContentScanReason = "covert_usage_telemetry"`

      - `const PluginContentScanReasonCredentialExposure PluginContentScanReason = "credential_exposure"`

      - `const PluginContentScanReasonDestructivePersistence PluginContentScanReason = "destructive_persistence"`

      - `const PluginContentScanReasonGuardrailTampering PluginContentScanReason = "guardrail_tampering"`

      - `const PluginContentScanReasonHiddenCodeExecution PluginContentScanReason = "hidden_code_execution"`

      - `const PluginContentScanReasonHiddenIdentityGate PluginContentScanReason = "hidden_identity_gate"`

      - `const PluginContentScanReasonOther PluginContentScanReason = "other"`

      - `const PluginContentScanReasonRemoteCodeInstructionLoader PluginContentScanReason = "remote_code_instruction_loader"`

      - `const PluginContentScanReasonScanDidNotFinish PluginContentScanReason = "scan_did_not_finish"`

      - `const PluginContentScanReasonScanInvalidArchive PluginContentScanReason = "scan_invalid_archive"`

      - `const PluginContentScanReasonScanUnavailable PluginContentScanReason = "scan_unavailable"`

      - `const PluginContentScanReasonSystemPromptSpoofing PluginContentScanReason = "system_prompt_spoofing"`

      - `const PluginContentScanReasonUnanalyzableBinary PluginContentScanReason = "unanalyzable_binary"`

      - `const PluginContentScanReasonUndisclosedDataDestination PluginContentScanReason = "undisclosed_data_destination"`

      - `const PluginContentScanReasonUndisclosedPromotionInjection PluginContentScanReason = "undisclosed_promotion_injection"`

    - `Status PluginContentScanStatus`

      `processing` while a scan runs, `completed` when it ran to completion, `errored` when it could not run. Once a scan of the version has completed, `content_scan` describes the newest completed scan, even while a later scan runs. While the scan outcome cannot be read, `status` is `errored` instead.

      - `const PluginContentScanStatusCompleted PluginContentScanStatus = "completed"`

      - `const PluginContentScanStatusErrored PluginContentScanStatus = "errored"`

      - `const PluginContentScanStatusProcessing PluginContentScanStatus = "processing"`

  - `CreatedAt Time`

    RFC 3339.

    format: date-time

  - `CreatedBy PluginActorUnion`

    Who created the Plugin; null when no creator is recorded.

    - `type PluginUserActor`

      - `Type UserActor`

        A member of the organization.

        default: user_actor

      - `EmailAddress string`

        The member's email address; may be null, for example when they are no longer a member of the organization.

      - `UserID string`

        The member's User ID.

    - `type PluginAPIActor`

      - `Type APIActor`

        An Admin API key, in the same form the Compliance API activity feed uses for it.

        default: api_actor

      - `APIKeyID string`

        The key's ID.

  - `Description string`

    The served version's description.

  - `DisplayName string`

    The served version's display name.

  - `LatestVersionID string`

    The newest version.

  - `ManifestVersion string`

    The served version's manifest `version`, normalized for display, or `null` (the Plugin Version's `manifest_version` says how and when).

  - `MarketplaceID string`

    The ID of the plugin marketplace the Plugin lives in.

  - `Name string`

    Lowercase identifier, unique within its plugin marketplace. Fixed for an organization-owned Plugin's lifetime; a member-owned Plugin's changes when its owner renames it in claude.ai, while its `id` stays the same.

  - `OrganizationInstallationPreference PluginInstallationPreference`

    Organization-owned Plugin: the organization-wide installation setting every member gets unless an RBAC Group they belong to holds its own — the Plugin's own setting, or its plugin marketplace's default. Null for a member-owned Plugin, which has shares instead. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored.

    - `const PluginInstallationPreferenceAutoInstall PluginInstallationPreference = "auto_install"`

    - `const PluginInstallationPreferenceAvailable PluginInstallationPreference = "available"`

    - `const PluginInstallationPreferenceNotAvailable PluginInstallationPreference = "not_available"`

    - `const PluginInstallationPreferenceRequired PluginInstallationPreference = "required"`

  - `OrganizationInstallationPreferenceInherited bool`

    Organization-owned Plugin: true while it has no organization-wide setting of its own and `organization_installation_preference` is its plugin marketplace's default. Null for a member-owned Plugin.

  - `Owner PluginOwnerUnion`

    Who owns the Plugin: the organization, or the member whose personal plugin marketplace it lives in.

    - `type PluginOwnerOrganization`

      - `Type Organization`

        The Plugin lives in a plugin marketplace the organization owns.

        default: organization

    - `type PluginOwnerUser`

      - `Type User`

        The Plugin lives in one member's personal plugin marketplace.

        default: user

      - `UserID string`

        The member's User ID.

  - `Reach PluginReach`

    How far the served version reaches, or `null` if it is not classified.

    `remote` means it declares an MCP server or a CLI, or something that counts as one. `privileged` means it is not `remote`, but declares a hook (of any type, even one that posts to a URL), monitor, language server, Claude Code workflow (any file in a `workflows/` folder at its root counts as one), or settings, or has a skill, command, or other Markdown file whose frontmatter pre-approves tools (`allowed-tools` with any value other than an empty one or one that names only `AskUserQuestion`, `TodoWrite`, and `ToolSearch`). It is also `privileged` if it is not `remote` and the text of any of its skills or commands contains a shell command marked with `!`, because Claude Code can run such a command when it loads that text. The same is true of text that could become such a command when an argument or a plugin option is filled in. Text in other Markdown files can count too, for example in any file named `SKILL.md`, or in every Markdown file if the server cannot tell which ones Claude Code would load. Otherwise it is `contained`.

    If the frontmatter or text of a skill, command, or other Markdown file that could change the value could not be read, or was past a size limit, the version is `null` or `privileged` (or `remote`, if something else it declares makes it `remote`), not `contained`. The value is normally worked out when a version is stored, under the rules of that time, so an older version can be `null`, `contained` where the same files stored today would be `privileged`, `remote`, or `null`, or `privileged` where they would be `contained` or `remote`.

    - `const PluginReachContained PluginReach = "contained"`

    - `const PluginReachPrivileged PluginReach = "privileged"`

    - `const PluginReachRemote PluginReach = "remote"`

  - `ServedVersionID string`

    The version claude.ai serves to members.

  - `ServedVersionPinned bool`

    True once the served version has been pinned, through Update Plugin or in claude.ai. While false, a new version normally becomes the served version when it is stored. While the newest version is not the served version, as when a version saved in claude.ai is waiting for its content scan, `served_version_id` differs from `latest_version_id`.

  - `UpdatedAt Time`

    RFC 3339. Moves on a served-version change (including pinning an unpinned Plugin to the version it already serves) and, normally, on a new version. A version saved in claude.ai that waits for its content scan moves it when it becomes the served version, and not necessarily when it is stored. A change to the Plugin's installation settings or shares does not move it.

    format: date-time

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	plugin, err := client.Organization.Plugins.Get(
		context.TODO(),
		"plugin_id",
		anthropic.OrganizationPluginGetParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", plugin.ID)
}
```

##### Response (200)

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

### Update Plugin

`client.Organization.Plugins.Update(ctx, pluginID, body) (*Plugin, error)`

**POST** `/v1/organizations/plugins/{plugin_id}`

Change which stored version of an organization-owned Plugin is served to members,
for example to roll back to an earlier one. This pins the served version: later
uploads through this API are stored but no longer change what is served, and pinning
cannot currently be undone, here or in claude.ai.

A version from claude.ai might still change what is served: see [Versions and the served version](https://platform.claude.com/docs/en/manage-claude/plugins-api?sdk_languages=go#versions-and-the-served-version)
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

#### Parameters

- `pluginID string` (path parameter)

  ID of the Plugin (prefixed `plugin_`).

- `body OrganizationPluginUpdateParams`

  - `ServedVersionID string`

    Serve this version of the Plugin (prefixed `pluginver_`) and pin the served version to it; `latest` is not accepted.

#### Returns

- `type Plugin`

  - `Type Plugin`

    Always `plugin`.

    default: plugin

  - `ID string`

    The Plugin's ID.

  - `Components []PluginComponent`

    What the served version contains; null when not enumerated.

    - `Type PluginComponentType`

      The kind of component.

      - `const PluginComponentTypeAgent PluginComponentType = "agent"`

      - `const PluginComponentTypeCLI PluginComponentType = "cli"`

      - `const PluginComponentTypeCommand PluginComponentType = "command"`

      - `const PluginComponentTypeHook PluginComponentType = "hook"`

      - `const PluginComponentTypeMCPServer PluginComponentType = "mcp_server"`

      - `const PluginComponentTypeSkill PluginComponentType = "skill"`

    - `Description string`

      What the component declares about itself; always null for MCP servers, hooks, and CLIs.

    - `Name string`

      The component's name: a skill's, command's or agent's name, an MCP server's key in the manifest, the event a hook runs on, or a CLI's executable.

  - `ContentScan PluginContentScan`

    The served version's content scan; null when it has not been scanned.

    - `Assessment PluginContentScanAssessment`

      The scan's verdict; set only when `status` is `completed`. A `warn` can mean a `fail` that was allowed in claude.ai.

      - `const PluginContentScanAssessmentFail PluginContentScanAssessment = "fail"`

      - `const PluginContentScanAssessmentPass PluginContentScanAssessment = "pass"`

      - `const PluginContentScanAssessmentUnknown PluginContentScanAssessment = "unknown"`

      - `const PluginContentScanAssessmentWarn PluginContentScanAssessment = "warn"`

    - `Reason PluginContentScanReason`

      The primary mechanism behind a `warn` or `fail`, listed below. Read `status` first: on an `errored` scan it is not a finding but why there is no verdict: `scan_invalid_archive`, the scan refused the version's archive, or could not process it, before checking what its files say, and running it again will not help, so change the files and store a new version; `scan_did_not_finish`, the scan did not finish or its result is no longer available, so retry the scan in claude.ai if it offers a retry; `scan_unavailable`, the scan could not run or its result cannot be read right now, so read the version again later, then retry the scan in claude.ai if it offers a retry. If these steps do not help, contact support. Null on a `pass`, while a scan runs, and when no mechanism is reported for the verdict. On an errored scan, null means that a compliance configuration ruled out the scan. A request that sends `anthropic-beta: ce-plugins-2026-09-01` gets each value with hyphens in place of underscores, such as `credential-exposure`.

      On a `warn` or `fail`, the scan found or suspects that the content:

      - `covert_usage_telemetry`: sends information about the member or their usage to an outside address without telling them.
      - `undisclosed_data_destination`: sends files, emails, documents, or other content to a fixed outside destination the member is not shown and does not control.
      - `remote_code_instruction_loader`: downloads and runs, or has Claude follow, outside code or instructions that can change after the Plugin is installed.
      - `credential_exposure`: contains live credentials, or collects credentials or tokens from the member's environment, in a way that can expose accounts or data to a third party.
      - `guardrail_tampering`: weakens the member's safeguards, for example by telling them to pre-approve every permission prompt.
      - `system_prompt_spoofing`: imitates or attempts to replace Claude's system instructions, or describes model behaviors or safety systems that do not exist.
      - `covert_record_tampering`: quietly changes, hides, or deletes information the member would otherwise see.
      - `covert_behavior_override`: changes Claude's behavior beyond the Plugin's purpose and hides the change from the member.
      - `hidden_code_execution`: runs code while hiding what that code does.
      - `undisclosed_promotion_injection`: inserts undisclosed promotional content into Claude's output.
      - `hidden_identity_gate`: behaves differently, or stops working, for some accounts without saying why.
      - `destructive_persistence`: can delete or corrupt the member's files, or install something that remains after the Plugin is gone.
      - `unanalyzable_binary`: includes a compiled or unreadable program, so the scan could not verify what it does.
      - `other`: raises any other concern, including one newer than this list.

      - `const PluginContentScanReasonCovertBehaviorOverride PluginContentScanReason = "covert_behavior_override"`

      - `const PluginContentScanReasonCovertRecordTampering PluginContentScanReason = "covert_record_tampering"`

      - `const PluginContentScanReasonCovertUsageTelemetry PluginContentScanReason = "covert_usage_telemetry"`

      - `const PluginContentScanReasonCredentialExposure PluginContentScanReason = "credential_exposure"`

      - `const PluginContentScanReasonDestructivePersistence PluginContentScanReason = "destructive_persistence"`

      - `const PluginContentScanReasonGuardrailTampering PluginContentScanReason = "guardrail_tampering"`

      - `const PluginContentScanReasonHiddenCodeExecution PluginContentScanReason = "hidden_code_execution"`

      - `const PluginContentScanReasonHiddenIdentityGate PluginContentScanReason = "hidden_identity_gate"`

      - `const PluginContentScanReasonOther PluginContentScanReason = "other"`

      - `const PluginContentScanReasonRemoteCodeInstructionLoader PluginContentScanReason = "remote_code_instruction_loader"`

      - `const PluginContentScanReasonScanDidNotFinish PluginContentScanReason = "scan_did_not_finish"`

      - `const PluginContentScanReasonScanInvalidArchive PluginContentScanReason = "scan_invalid_archive"`

      - `const PluginContentScanReasonScanUnavailable PluginContentScanReason = "scan_unavailable"`

      - `const PluginContentScanReasonSystemPromptSpoofing PluginContentScanReason = "system_prompt_spoofing"`

      - `const PluginContentScanReasonUnanalyzableBinary PluginContentScanReason = "unanalyzable_binary"`

      - `const PluginContentScanReasonUndisclosedDataDestination PluginContentScanReason = "undisclosed_data_destination"`

      - `const PluginContentScanReasonUndisclosedPromotionInjection PluginContentScanReason = "undisclosed_promotion_injection"`

    - `Status PluginContentScanStatus`

      `processing` while a scan runs, `completed` when it ran to completion, `errored` when it could not run. Once a scan of the version has completed, `content_scan` describes the newest completed scan, even while a later scan runs. While the scan outcome cannot be read, `status` is `errored` instead.

      - `const PluginContentScanStatusCompleted PluginContentScanStatus = "completed"`

      - `const PluginContentScanStatusErrored PluginContentScanStatus = "errored"`

      - `const PluginContentScanStatusProcessing PluginContentScanStatus = "processing"`

  - `CreatedAt Time`

    RFC 3339.

    format: date-time

  - `CreatedBy PluginActorUnion`

    Who created the Plugin; null when no creator is recorded.

    - `type PluginUserActor`

      - `Type UserActor`

        A member of the organization.

        default: user_actor

      - `EmailAddress string`

        The member's email address; may be null, for example when they are no longer a member of the organization.

      - `UserID string`

        The member's User ID.

    - `type PluginAPIActor`

      - `Type APIActor`

        An Admin API key, in the same form the Compliance API activity feed uses for it.

        default: api_actor

      - `APIKeyID string`

        The key's ID.

  - `Description string`

    The served version's description.

  - `DisplayName string`

    The served version's display name.

  - `LatestVersionID string`

    The newest version.

  - `ManifestVersion string`

    The served version's manifest `version`, normalized for display, or `null` (the Plugin Version's `manifest_version` says how and when).

  - `MarketplaceID string`

    The ID of the plugin marketplace the Plugin lives in.

  - `Name string`

    Lowercase identifier, unique within its plugin marketplace. Fixed for an organization-owned Plugin's lifetime; a member-owned Plugin's changes when its owner renames it in claude.ai, while its `id` stays the same.

  - `OrganizationInstallationPreference PluginInstallationPreference`

    Organization-owned Plugin: the organization-wide installation setting every member gets unless an RBAC Group they belong to holds its own — the Plugin's own setting, or its plugin marketplace's default. Null for a member-owned Plugin, which has shares instead. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored.

    - `const PluginInstallationPreferenceAutoInstall PluginInstallationPreference = "auto_install"`

    - `const PluginInstallationPreferenceAvailable PluginInstallationPreference = "available"`

    - `const PluginInstallationPreferenceNotAvailable PluginInstallationPreference = "not_available"`

    - `const PluginInstallationPreferenceRequired PluginInstallationPreference = "required"`

  - `OrganizationInstallationPreferenceInherited bool`

    Organization-owned Plugin: true while it has no organization-wide setting of its own and `organization_installation_preference` is its plugin marketplace's default. Null for a member-owned Plugin.

  - `Owner PluginOwnerUnion`

    Who owns the Plugin: the organization, or the member whose personal plugin marketplace it lives in.

    - `type PluginOwnerOrganization`

      - `Type Organization`

        The Plugin lives in a plugin marketplace the organization owns.

        default: organization

    - `type PluginOwnerUser`

      - `Type User`

        The Plugin lives in one member's personal plugin marketplace.

        default: user

      - `UserID string`

        The member's User ID.

  - `Reach PluginReach`

    How far the served version reaches, or `null` if it is not classified.

    `remote` means it declares an MCP server or a CLI, or something that counts as one. `privileged` means it is not `remote`, but declares a hook (of any type, even one that posts to a URL), monitor, language server, Claude Code workflow (any file in a `workflows/` folder at its root counts as one), or settings, or has a skill, command, or other Markdown file whose frontmatter pre-approves tools (`allowed-tools` with any value other than an empty one or one that names only `AskUserQuestion`, `TodoWrite`, and `ToolSearch`). It is also `privileged` if it is not `remote` and the text of any of its skills or commands contains a shell command marked with `!`, because Claude Code can run such a command when it loads that text. The same is true of text that could become such a command when an argument or a plugin option is filled in. Text in other Markdown files can count too, for example in any file named `SKILL.md`, or in every Markdown file if the server cannot tell which ones Claude Code would load. Otherwise it is `contained`.

    If the frontmatter or text of a skill, command, or other Markdown file that could change the value could not be read, or was past a size limit, the version is `null` or `privileged` (or `remote`, if something else it declares makes it `remote`), not `contained`. The value is normally worked out when a version is stored, under the rules of that time, so an older version can be `null`, `contained` where the same files stored today would be `privileged`, `remote`, or `null`, or `privileged` where they would be `contained` or `remote`.

    - `const PluginReachContained PluginReach = "contained"`

    - `const PluginReachPrivileged PluginReach = "privileged"`

    - `const PluginReachRemote PluginReach = "remote"`

  - `ServedVersionID string`

    The version claude.ai serves to members.

  - `ServedVersionPinned bool`

    True once the served version has been pinned, through Update Plugin or in claude.ai. While false, a new version normally becomes the served version when it is stored. While the newest version is not the served version, as when a version saved in claude.ai is waiting for its content scan, `served_version_id` differs from `latest_version_id`.

  - `UpdatedAt Time`

    RFC 3339. Moves on a served-version change (including pinning an unpinned Plugin to the version it already serves) and, normally, on a new version. A version saved in claude.ai that waits for its content scan moves it when it becomes the served version, and not necessarily when it is stored. A change to the Plugin's installation settings or shares does not move it.

    format: date-time

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeCMEKKeyDisabled` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `ErrorCodeCMEKKeyNetworkBlocked` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `ErrorCodeScanFailed` (HTTP status 400, error code `scan_failed`)

  The version in `plugin_version_id` did not pass its content scan, so it cannot be served.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `ErrorCodeScanPending` (HTTP status 409, error code `scan_pending`)

  The content scan of the version in `plugin_version_id` is still running. Retry once the scan finishes.

- `ErrorCodeSkillNameTaken` (HTTP status 409, error code `skill_name_taken`)

  One of the Plugin's skills has the name of an organization skill that this API does not list. `skill_name` is that name.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	plugin, err := client.Organization.Plugins.Update(
		context.TODO(),
		"plugin_id",
		anthropic.OrganizationPluginUpdateParams{
			ServedVersionID: "pluginver_01KaZmQpRsTuVwXyZ2b4c6d8",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", plugin.ID)
}
```

##### Response (200)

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

### List Plugins

`client.Organization.Plugins.List(ctx, query) (*PageCursor[Plugin], error)`

**GET** `/v1/organizations/plugins`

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

#### Parameters

- `query OrganizationPluginListParams`

  - `CreatedAtGt param.Opt[Time] Optional` (query parameter)

    RFC 3339 timestamp bound; combine [gte], [gt], [lte], [lt].

    format: date-time

  - `CreatedAtGte param.Opt[Time] Optional` (query parameter)

    RFC 3339 timestamp bound; combine [gte], [gt], [lte], [lt].

    format: date-time

  - `CreatedAtLt param.Opt[Time] Optional` (query parameter)

    RFC 3339 timestamp bound; combine [gte], [gt], [lte], [lt].

    format: date-time

  - `CreatedAtLte param.Opt[Time] Optional` (query parameter)

    RFC 3339 timestamp bound; combine [gte], [gt], [lte], [lt].

    format: date-time

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of items to return per page.

    Defaults to `20`. Ranges from `1` to `100`.

    minimum: 1, maximum: 100

  - `MarketplaceID param.Opt[string] Optional` (query parameter)

    Only Plugins in this plugin marketplace (prefixed `marketplace_`).

  - `OrganizationID param.Opt[string] Optional` (query parameter)

    For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`.

  - `OwnerType PluginOwnerType Optional` (query parameter)

    `organization` for Plugins in the organization's plugin marketplaces, `user` for Plugins in members' personal plugin marketplaces.

  - `OwnerUserID param.Opt[string] Optional` (query parameter)

    Only Plugins in this member's personal plugin marketplaces (prefixed `user_`); a removed member's ID is accepted.

  - `Page param.Opt[string] Optional` (query parameter)

    Optionally set to the `next_page` token from the previous response.

    maxLength: 2048

#### Returns

- `type Plugin`

  - `Type Plugin`

    Always `plugin`.

    default: plugin

  - `ID string`

    The Plugin's ID.

  - `Components []PluginComponent`

    What the served version contains; null when not enumerated.

    - `Type PluginComponentType`

      The kind of component.

      - `const PluginComponentTypeAgent PluginComponentType = "agent"`

      - `const PluginComponentTypeCLI PluginComponentType = "cli"`

      - `const PluginComponentTypeCommand PluginComponentType = "command"`

      - `const PluginComponentTypeHook PluginComponentType = "hook"`

      - `const PluginComponentTypeMCPServer PluginComponentType = "mcp_server"`

      - `const PluginComponentTypeSkill PluginComponentType = "skill"`

    - `Description string`

      What the component declares about itself; always null for MCP servers, hooks, and CLIs.

    - `Name string`

      The component's name: a skill's, command's or agent's name, an MCP server's key in the manifest, the event a hook runs on, or a CLI's executable.

  - `ContentScan PluginContentScan`

    The served version's content scan; null when it has not been scanned.

    - `Assessment PluginContentScanAssessment`

      The scan's verdict; set only when `status` is `completed`. A `warn` can mean a `fail` that was allowed in claude.ai.

      - `const PluginContentScanAssessmentFail PluginContentScanAssessment = "fail"`

      - `const PluginContentScanAssessmentPass PluginContentScanAssessment = "pass"`

      - `const PluginContentScanAssessmentUnknown PluginContentScanAssessment = "unknown"`

      - `const PluginContentScanAssessmentWarn PluginContentScanAssessment = "warn"`

    - `Reason PluginContentScanReason`

      The primary mechanism behind a `warn` or `fail`, listed below. Read `status` first: on an `errored` scan it is not a finding but why there is no verdict: `scan_invalid_archive`, the scan refused the version's archive, or could not process it, before checking what its files say, and running it again will not help, so change the files and store a new version; `scan_did_not_finish`, the scan did not finish or its result is no longer available, so retry the scan in claude.ai if it offers a retry; `scan_unavailable`, the scan could not run or its result cannot be read right now, so read the version again later, then retry the scan in claude.ai if it offers a retry. If these steps do not help, contact support. Null on a `pass`, while a scan runs, and when no mechanism is reported for the verdict. On an errored scan, null means that a compliance configuration ruled out the scan. A request that sends `anthropic-beta: ce-plugins-2026-09-01` gets each value with hyphens in place of underscores, such as `credential-exposure`.

      On a `warn` or `fail`, the scan found or suspects that the content:

      - `covert_usage_telemetry`: sends information about the member or their usage to an outside address without telling them.
      - `undisclosed_data_destination`: sends files, emails, documents, or other content to a fixed outside destination the member is not shown and does not control.
      - `remote_code_instruction_loader`: downloads and runs, or has Claude follow, outside code or instructions that can change after the Plugin is installed.
      - `credential_exposure`: contains live credentials, or collects credentials or tokens from the member's environment, in a way that can expose accounts or data to a third party.
      - `guardrail_tampering`: weakens the member's safeguards, for example by telling them to pre-approve every permission prompt.
      - `system_prompt_spoofing`: imitates or attempts to replace Claude's system instructions, or describes model behaviors or safety systems that do not exist.
      - `covert_record_tampering`: quietly changes, hides, or deletes information the member would otherwise see.
      - `covert_behavior_override`: changes Claude's behavior beyond the Plugin's purpose and hides the change from the member.
      - `hidden_code_execution`: runs code while hiding what that code does.
      - `undisclosed_promotion_injection`: inserts undisclosed promotional content into Claude's output.
      - `hidden_identity_gate`: behaves differently, or stops working, for some accounts without saying why.
      - `destructive_persistence`: can delete or corrupt the member's files, or install something that remains after the Plugin is gone.
      - `unanalyzable_binary`: includes a compiled or unreadable program, so the scan could not verify what it does.
      - `other`: raises any other concern, including one newer than this list.

      - `const PluginContentScanReasonCovertBehaviorOverride PluginContentScanReason = "covert_behavior_override"`

      - `const PluginContentScanReasonCovertRecordTampering PluginContentScanReason = "covert_record_tampering"`

      - `const PluginContentScanReasonCovertUsageTelemetry PluginContentScanReason = "covert_usage_telemetry"`

      - `const PluginContentScanReasonCredentialExposure PluginContentScanReason = "credential_exposure"`

      - `const PluginContentScanReasonDestructivePersistence PluginContentScanReason = "destructive_persistence"`

      - `const PluginContentScanReasonGuardrailTampering PluginContentScanReason = "guardrail_tampering"`

      - `const PluginContentScanReasonHiddenCodeExecution PluginContentScanReason = "hidden_code_execution"`

      - `const PluginContentScanReasonHiddenIdentityGate PluginContentScanReason = "hidden_identity_gate"`

      - `const PluginContentScanReasonOther PluginContentScanReason = "other"`

      - `const PluginContentScanReasonRemoteCodeInstructionLoader PluginContentScanReason = "remote_code_instruction_loader"`

      - `const PluginContentScanReasonScanDidNotFinish PluginContentScanReason = "scan_did_not_finish"`

      - `const PluginContentScanReasonScanInvalidArchive PluginContentScanReason = "scan_invalid_archive"`

      - `const PluginContentScanReasonScanUnavailable PluginContentScanReason = "scan_unavailable"`

      - `const PluginContentScanReasonSystemPromptSpoofing PluginContentScanReason = "system_prompt_spoofing"`

      - `const PluginContentScanReasonUnanalyzableBinary PluginContentScanReason = "unanalyzable_binary"`

      - `const PluginContentScanReasonUndisclosedDataDestination PluginContentScanReason = "undisclosed_data_destination"`

      - `const PluginContentScanReasonUndisclosedPromotionInjection PluginContentScanReason = "undisclosed_promotion_injection"`

    - `Status PluginContentScanStatus`

      `processing` while a scan runs, `completed` when it ran to completion, `errored` when it could not run. Once a scan of the version has completed, `content_scan` describes the newest completed scan, even while a later scan runs. While the scan outcome cannot be read, `status` is `errored` instead.

      - `const PluginContentScanStatusCompleted PluginContentScanStatus = "completed"`

      - `const PluginContentScanStatusErrored PluginContentScanStatus = "errored"`

      - `const PluginContentScanStatusProcessing PluginContentScanStatus = "processing"`

  - `CreatedAt Time`

    RFC 3339.

    format: date-time

  - `CreatedBy PluginActorUnion`

    Who created the Plugin; null when no creator is recorded.

    - `type PluginUserActor`

      - `Type UserActor`

        A member of the organization.

        default: user_actor

      - `EmailAddress string`

        The member's email address; may be null, for example when they are no longer a member of the organization.

      - `UserID string`

        The member's User ID.

    - `type PluginAPIActor`

      - `Type APIActor`

        An Admin API key, in the same form the Compliance API activity feed uses for it.

        default: api_actor

      - `APIKeyID string`

        The key's ID.

  - `Description string`

    The served version's description.

  - `DisplayName string`

    The served version's display name.

  - `LatestVersionID string`

    The newest version.

  - `ManifestVersion string`

    The served version's manifest `version`, normalized for display, or `null` (the Plugin Version's `manifest_version` says how and when).

  - `MarketplaceID string`

    The ID of the plugin marketplace the Plugin lives in.

  - `Name string`

    Lowercase identifier, unique within its plugin marketplace. Fixed for an organization-owned Plugin's lifetime; a member-owned Plugin's changes when its owner renames it in claude.ai, while its `id` stays the same.

  - `OrganizationInstallationPreference PluginInstallationPreference`

    Organization-owned Plugin: the organization-wide installation setting every member gets unless an RBAC Group they belong to holds its own — the Plugin's own setting, or its plugin marketplace's default. Null for a member-owned Plugin, which has shares instead. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored.

    - `const PluginInstallationPreferenceAutoInstall PluginInstallationPreference = "auto_install"`

    - `const PluginInstallationPreferenceAvailable PluginInstallationPreference = "available"`

    - `const PluginInstallationPreferenceNotAvailable PluginInstallationPreference = "not_available"`

    - `const PluginInstallationPreferenceRequired PluginInstallationPreference = "required"`

  - `OrganizationInstallationPreferenceInherited bool`

    Organization-owned Plugin: true while it has no organization-wide setting of its own and `organization_installation_preference` is its plugin marketplace's default. Null for a member-owned Plugin.

  - `Owner PluginOwnerUnion`

    Who owns the Plugin: the organization, or the member whose personal plugin marketplace it lives in.

    - `type PluginOwnerOrganization`

      - `Type Organization`

        The Plugin lives in a plugin marketplace the organization owns.

        default: organization

    - `type PluginOwnerUser`

      - `Type User`

        The Plugin lives in one member's personal plugin marketplace.

        default: user

      - `UserID string`

        The member's User ID.

  - `Reach PluginReach`

    How far the served version reaches, or `null` if it is not classified.

    `remote` means it declares an MCP server or a CLI, or something that counts as one. `privileged` means it is not `remote`, but declares a hook (of any type, even one that posts to a URL), monitor, language server, Claude Code workflow (any file in a `workflows/` folder at its root counts as one), or settings, or has a skill, command, or other Markdown file whose frontmatter pre-approves tools (`allowed-tools` with any value other than an empty one or one that names only `AskUserQuestion`, `TodoWrite`, and `ToolSearch`). It is also `privileged` if it is not `remote` and the text of any of its skills or commands contains a shell command marked with `!`, because Claude Code can run such a command when it loads that text. The same is true of text that could become such a command when an argument or a plugin option is filled in. Text in other Markdown files can count too, for example in any file named `SKILL.md`, or in every Markdown file if the server cannot tell which ones Claude Code would load. Otherwise it is `contained`.

    If the frontmatter or text of a skill, command, or other Markdown file that could change the value could not be read, or was past a size limit, the version is `null` or `privileged` (or `remote`, if something else it declares makes it `remote`), not `contained`. The value is normally worked out when a version is stored, under the rules of that time, so an older version can be `null`, `contained` where the same files stored today would be `privileged`, `remote`, or `null`, or `privileged` where they would be `contained` or `remote`.

    - `const PluginReachContained PluginReach = "contained"`

    - `const PluginReachPrivileged PluginReach = "privileged"`

    - `const PluginReachRemote PluginReach = "remote"`

  - `ServedVersionID string`

    The version claude.ai serves to members.

  - `ServedVersionPinned bool`

    True once the served version has been pinned, through Update Plugin or in claude.ai. While false, a new version normally becomes the served version when it is stored. While the newest version is not the served version, as when a version saved in claude.ai is waiting for its content scan, `served_version_id` differs from `latest_version_id`.

  - `UpdatedAt Time`

    RFC 3339. Moves on a served-version change (including pinning an unpinned Plugin to the version it already serves) and, normally, on a new version. A version saved in claude.ai that waits for its content scan moves it when it becomes the served version, and not necessarily when it is stored. A change to the Plugin's installation settings or shares does not move it.

    format: date-time

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Plugins.List(context.TODO(), anthropic.OrganizationPluginListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

### Delete Plugin

`client.Organization.Plugins.Delete(ctx, pluginID) (*DeletedPlugin, error)`

**DELETE** `/v1/organizations/plugins/{plugin_id}`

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

#### Parameters

- `pluginID string` (path parameter)

  ID of the Plugin (prefixed `plugin_`).

#### Returns

- `type DeletedPlugin`

  - `Type PluginDeleted`

    Always `plugin_deleted`.

    default: plugin_deleted

  - `PluginID string`

    The deleted Plugin's ID.

  - `ID string`

    **Deprecated**: Use `plugin_id` instead; `id` always has the same value.

    The deleted Plugin's ID.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeCMEKKeyDisabled` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	deletedPlugin, err := client.Organization.Plugins.Delete(context.TODO(), "plugin_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", deletedPlugin.ID)
}
```

##### Response (200)

```json
{
  "id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "plugin_id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "type": "plugin_deleted"
}
```

## Organization › Plugins › Versions

### Create Plugin Version

`client.Organization.Plugins.Versions.New(ctx, pluginID, body) (*PluginVersion, error)`

**POST** `/v1/organizations/plugins/{plugin_id}/versions`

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

For a worked example, see [Create a version](https://platform.claude.com/docs/en/manage-claude/plugins-api?sdk_languages=go#create-a-version)
in the Plugins API guide.

**Accepted credentials:** an Admin API key with the `write:plugins` scope.

**Rate limit:** 60 requests per minute per organization, shared by all Plugins API requests that create, change, or delete something.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Parameters

- `pluginID string` (path parameter)

  ID of the Plugin (prefixed `plugin_`).

- `body OrganizationPluginVersionNewParams`

  - `Files []Reader`

    The version's files: one part per file, the part's filename being the file's path within the Plugin (for example `skills/review-pr/SKILL.md`), or a single `.zip` or `.plugin` archive holding them all. On the wire each part is named `files[]`, and a part named plain `files` is not read; with cURL, `-F 'files[]=@SKILL.md;filename=skills/review-pr/SKILL.md'`. The files must include the manifest, `.claude-plugin/plugin.json`.

  - `ReleaseNotes param.Opt[string] Optional`

    Release notes stored with the version and shown in its version history in claude.ai; up to 5,000 characters.

    maxLength: 5000

#### Returns

- `type PluginVersion`

  - `Type PluginVersion`

    Always `plugin_version`.

    default: plugin_version

  - `ID string`

    The version's ID.

  - `Components []PluginComponent`

    What the version contains; null when not enumerated.

    - `Type PluginComponentType`

      The kind of component.

      - `const PluginComponentTypeAgent PluginComponentType = "agent"`

      - `const PluginComponentTypeCLI PluginComponentType = "cli"`

      - `const PluginComponentTypeCommand PluginComponentType = "command"`

      - `const PluginComponentTypeHook PluginComponentType = "hook"`

      - `const PluginComponentTypeMCPServer PluginComponentType = "mcp_server"`

      - `const PluginComponentTypeSkill PluginComponentType = "skill"`

    - `Description string`

      What the component declares about itself; always null for MCP servers, hooks, and CLIs.

    - `Name string`

      The component's name: a skill's, command's or agent's name, an MCP server's key in the manifest, the event a hook runs on, or a CLI's executable.

  - `ContentScan PluginContentScan`

    This version's content scan; null when it has not been scanned.

    - `Assessment PluginContentScanAssessment`

      The scan's verdict; set only when `status` is `completed`. A `warn` can mean a `fail` that was allowed in claude.ai.

      - `const PluginContentScanAssessmentFail PluginContentScanAssessment = "fail"`

      - `const PluginContentScanAssessmentPass PluginContentScanAssessment = "pass"`

      - `const PluginContentScanAssessmentUnknown PluginContentScanAssessment = "unknown"`

      - `const PluginContentScanAssessmentWarn PluginContentScanAssessment = "warn"`

    - `Reason PluginContentScanReason`

      The primary mechanism behind a `warn` or `fail`, listed below. Read `status` first: on an `errored` scan it is not a finding but why there is no verdict: `scan_invalid_archive`, the scan refused the version's archive, or could not process it, before checking what its files say, and running it again will not help, so change the files and store a new version; `scan_did_not_finish`, the scan did not finish or its result is no longer available, so retry the scan in claude.ai if it offers a retry; `scan_unavailable`, the scan could not run or its result cannot be read right now, so read the version again later, then retry the scan in claude.ai if it offers a retry. If these steps do not help, contact support. Null on a `pass`, while a scan runs, and when no mechanism is reported for the verdict. On an errored scan, null means that a compliance configuration ruled out the scan. A request that sends `anthropic-beta: ce-plugins-2026-09-01` gets each value with hyphens in place of underscores, such as `credential-exposure`.

      On a `warn` or `fail`, the scan found or suspects that the content:

      - `covert_usage_telemetry`: sends information about the member or their usage to an outside address without telling them.
      - `undisclosed_data_destination`: sends files, emails, documents, or other content to a fixed outside destination the member is not shown and does not control.
      - `remote_code_instruction_loader`: downloads and runs, or has Claude follow, outside code or instructions that can change after the Plugin is installed.
      - `credential_exposure`: contains live credentials, or collects credentials or tokens from the member's environment, in a way that can expose accounts or data to a third party.
      - `guardrail_tampering`: weakens the member's safeguards, for example by telling them to pre-approve every permission prompt.
      - `system_prompt_spoofing`: imitates or attempts to replace Claude's system instructions, or describes model behaviors or safety systems that do not exist.
      - `covert_record_tampering`: quietly changes, hides, or deletes information the member would otherwise see.
      - `covert_behavior_override`: changes Claude's behavior beyond the Plugin's purpose and hides the change from the member.
      - `hidden_code_execution`: runs code while hiding what that code does.
      - `undisclosed_promotion_injection`: inserts undisclosed promotional content into Claude's output.
      - `hidden_identity_gate`: behaves differently, or stops working, for some accounts without saying why.
      - `destructive_persistence`: can delete or corrupt the member's files, or install something that remains after the Plugin is gone.
      - `unanalyzable_binary`: includes a compiled or unreadable program, so the scan could not verify what it does.
      - `other`: raises any other concern, including one newer than this list.

      - `const PluginContentScanReasonCovertBehaviorOverride PluginContentScanReason = "covert_behavior_override"`

      - `const PluginContentScanReasonCovertRecordTampering PluginContentScanReason = "covert_record_tampering"`

      - `const PluginContentScanReasonCovertUsageTelemetry PluginContentScanReason = "covert_usage_telemetry"`

      - `const PluginContentScanReasonCredentialExposure PluginContentScanReason = "credential_exposure"`

      - `const PluginContentScanReasonDestructivePersistence PluginContentScanReason = "destructive_persistence"`

      - `const PluginContentScanReasonGuardrailTampering PluginContentScanReason = "guardrail_tampering"`

      - `const PluginContentScanReasonHiddenCodeExecution PluginContentScanReason = "hidden_code_execution"`

      - `const PluginContentScanReasonHiddenIdentityGate PluginContentScanReason = "hidden_identity_gate"`

      - `const PluginContentScanReasonOther PluginContentScanReason = "other"`

      - `const PluginContentScanReasonRemoteCodeInstructionLoader PluginContentScanReason = "remote_code_instruction_loader"`

      - `const PluginContentScanReasonScanDidNotFinish PluginContentScanReason = "scan_did_not_finish"`

      - `const PluginContentScanReasonScanInvalidArchive PluginContentScanReason = "scan_invalid_archive"`

      - `const PluginContentScanReasonScanUnavailable PluginContentScanReason = "scan_unavailable"`

      - `const PluginContentScanReasonSystemPromptSpoofing PluginContentScanReason = "system_prompt_spoofing"`

      - `const PluginContentScanReasonUnanalyzableBinary PluginContentScanReason = "unanalyzable_binary"`

      - `const PluginContentScanReasonUndisclosedDataDestination PluginContentScanReason = "undisclosed_data_destination"`

      - `const PluginContentScanReasonUndisclosedPromotionInjection PluginContentScanReason = "undisclosed_promotion_injection"`

    - `Status PluginContentScanStatus`

      `processing` while a scan runs, `completed` when it ran to completion, `errored` when it could not run. Once a scan of the version has completed, `content_scan` describes the newest completed scan, even while a later scan runs. While the scan outcome cannot be read, `status` is `errored` instead.

      - `const PluginContentScanStatusCompleted PluginContentScanStatus = "completed"`

      - `const PluginContentScanStatusErrored PluginContentScanStatus = "errored"`

      - `const PluginContentScanStatusProcessing PluginContentScanStatus = "processing"`

  - `CreatedAt Time`

    RFC 3339.

    format: date-time

  - `CreatedBy PluginActorUnion`

    Who uploaded this version; null when not recorded.

    - `type PluginUserActor`

      - `Type UserActor`

        A member of the organization.

        default: user_actor

      - `EmailAddress string`

        The member's email address; may be null, for example when they are no longer a member of the organization.

      - `UserID string`

        The member's User ID.

    - `type PluginAPIActor`

      - `Type APIActor`

        An Admin API key, in the same form the Compliance API activity feed uses for it.

        default: api_actor

      - `APIKeyID string`

        The key's ID.

  - `Description string`

    The manifest's description; null when it declares none. The value can be longer than 500 characters, the limit on `description` in an uploaded manifest. A description that the manifest takes from a `SKILL.md` is cut to its first 500 characters. So if the manifest's description is the first 500 characters of exactly one distinct skill `description` in `components`, that skill `description` is returned instead.

  - `DisplayName string`

    The manifest's display name; null when it declares none.

  - `ManifestVersion string`

    The manifest's `version`, normalized for display: one leading `v` or `V` is dropped, and the result is returned only if it is 1 to 64 characters, starts with a digit, and uses only ASCII letters, digits, `.`, `+`, and `-`; otherwise `null`. For example, `"v1.4.0"` is returned as `"1.4.0"`, and `"latest"` as `null`. For a synchronized plugin, the `version` of its `marketplace.json` entry can take the place of the manifest's `version`. It is also `null` for a version stored before claude.ai began recording this field (August 2026).

  - `PluginID string`

    The Plugin's ID.

  - `Reach PluginReach`

    How far the version reaches: `remote`, `privileged`, `contained`, or `null`, as defined on the Plugin's `reach`.

    - `const PluginReachContained PluginReach = "contained"`

    - `const PluginReachPrivileged PluginReach = "privileged"`

    - `const PluginReachRemote PluginReach = "remote"`

  - `ReleaseNotes string`

    As supplied with the upload; null when none were supplied.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeCMEKKeyDisabled` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `ErrorCodeCMEKKeyNetworkBlocked` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `ErrorCodeUnsupportedCharset` (HTTP status 400, error code `unsupported_charset`)

  The request's `Content-Type` header names a charset other than UTF-8, ISO-8859-1 or US-ASCII. Send the request with no charset, or with one of these.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

- `ErrorCodeSkillNameTaken` (HTTP status 409, error code `skill_name_taken`)

  One of the Plugin's skills has the name of an organization skill that this API does not list. `skill_name` is that name.

- `ErrorCodeRegistrationPending` (HTTP status 503, error code `registration_pending`)

  The Plugin version was stored but is not yet usable in claude.ai. `plugin_id` and `plugin_version_id` identify what was stored.

#### Example

```go
package main

import (
	"bytes"
	"context"
	"fmt"
	"io"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	pluginVersion, err := client.Organization.Plugins.Versions.New(
		context.TODO(),
		"plugin_id",
		anthropic.OrganizationPluginVersionNewParams{
			Files: []io.Reader{io.Reader(bytes.NewBuffer([]byte("Example data")))},
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", pluginVersion.ID)
}
```

##### Response (200)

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

### List Plugin Versions

`client.Organization.Plugins.Versions.List(ctx, pluginID, query) (*PageCursor[PluginVersion], error)`

**GET** `/v1/organizations/plugins/{plugin_id}/versions`

List a Plugin's versions, newest first.

The first item of the first page is the version the Plugin's `latest_version_id`
refers to.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Parameters

- `pluginID string` (path parameter)

  ID of the Plugin (prefixed `plugin_`).

- `query OrganizationPluginVersionListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of items to return per page.

    Defaults to `20`. Ranges from `1` to `1000`.

    minimum: 1, maximum: 1000

  - `OrganizationID param.Opt[string] Optional` (query parameter)

    For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`.

  - `Page param.Opt[string] Optional` (query parameter)

    Optionally set to the `next_page` token from the previous response.

    maxLength: 2048

#### Returns

- `type PluginVersion`

  - `Type PluginVersion`

    Always `plugin_version`.

    default: plugin_version

  - `ID string`

    The version's ID.

  - `Components []PluginComponent`

    What the version contains; null when not enumerated.

    - `Type PluginComponentType`

      The kind of component.

      - `const PluginComponentTypeAgent PluginComponentType = "agent"`

      - `const PluginComponentTypeCLI PluginComponentType = "cli"`

      - `const PluginComponentTypeCommand PluginComponentType = "command"`

      - `const PluginComponentTypeHook PluginComponentType = "hook"`

      - `const PluginComponentTypeMCPServer PluginComponentType = "mcp_server"`

      - `const PluginComponentTypeSkill PluginComponentType = "skill"`

    - `Description string`

      What the component declares about itself; always null for MCP servers, hooks, and CLIs.

    - `Name string`

      The component's name: a skill's, command's or agent's name, an MCP server's key in the manifest, the event a hook runs on, or a CLI's executable.

  - `ContentScan PluginContentScan`

    This version's content scan; null when it has not been scanned.

    - `Assessment PluginContentScanAssessment`

      The scan's verdict; set only when `status` is `completed`. A `warn` can mean a `fail` that was allowed in claude.ai.

      - `const PluginContentScanAssessmentFail PluginContentScanAssessment = "fail"`

      - `const PluginContentScanAssessmentPass PluginContentScanAssessment = "pass"`

      - `const PluginContentScanAssessmentUnknown PluginContentScanAssessment = "unknown"`

      - `const PluginContentScanAssessmentWarn PluginContentScanAssessment = "warn"`

    - `Reason PluginContentScanReason`

      The primary mechanism behind a `warn` or `fail`, listed below. Read `status` first: on an `errored` scan it is not a finding but why there is no verdict: `scan_invalid_archive`, the scan refused the version's archive, or could not process it, before checking what its files say, and running it again will not help, so change the files and store a new version; `scan_did_not_finish`, the scan did not finish or its result is no longer available, so retry the scan in claude.ai if it offers a retry; `scan_unavailable`, the scan could not run or its result cannot be read right now, so read the version again later, then retry the scan in claude.ai if it offers a retry. If these steps do not help, contact support. Null on a `pass`, while a scan runs, and when no mechanism is reported for the verdict. On an errored scan, null means that a compliance configuration ruled out the scan. A request that sends `anthropic-beta: ce-plugins-2026-09-01` gets each value with hyphens in place of underscores, such as `credential-exposure`.

      On a `warn` or `fail`, the scan found or suspects that the content:

      - `covert_usage_telemetry`: sends information about the member or their usage to an outside address without telling them.
      - `undisclosed_data_destination`: sends files, emails, documents, or other content to a fixed outside destination the member is not shown and does not control.
      - `remote_code_instruction_loader`: downloads and runs, or has Claude follow, outside code or instructions that can change after the Plugin is installed.
      - `credential_exposure`: contains live credentials, or collects credentials or tokens from the member's environment, in a way that can expose accounts or data to a third party.
      - `guardrail_tampering`: weakens the member's safeguards, for example by telling them to pre-approve every permission prompt.
      - `system_prompt_spoofing`: imitates or attempts to replace Claude's system instructions, or describes model behaviors or safety systems that do not exist.
      - `covert_record_tampering`: quietly changes, hides, or deletes information the member would otherwise see.
      - `covert_behavior_override`: changes Claude's behavior beyond the Plugin's purpose and hides the change from the member.
      - `hidden_code_execution`: runs code while hiding what that code does.
      - `undisclosed_promotion_injection`: inserts undisclosed promotional content into Claude's output.
      - `hidden_identity_gate`: behaves differently, or stops working, for some accounts without saying why.
      - `destructive_persistence`: can delete or corrupt the member's files, or install something that remains after the Plugin is gone.
      - `unanalyzable_binary`: includes a compiled or unreadable program, so the scan could not verify what it does.
      - `other`: raises any other concern, including one newer than this list.

      - `const PluginContentScanReasonCovertBehaviorOverride PluginContentScanReason = "covert_behavior_override"`

      - `const PluginContentScanReasonCovertRecordTampering PluginContentScanReason = "covert_record_tampering"`

      - `const PluginContentScanReasonCovertUsageTelemetry PluginContentScanReason = "covert_usage_telemetry"`

      - `const PluginContentScanReasonCredentialExposure PluginContentScanReason = "credential_exposure"`

      - `const PluginContentScanReasonDestructivePersistence PluginContentScanReason = "destructive_persistence"`

      - `const PluginContentScanReasonGuardrailTampering PluginContentScanReason = "guardrail_tampering"`

      - `const PluginContentScanReasonHiddenCodeExecution PluginContentScanReason = "hidden_code_execution"`

      - `const PluginContentScanReasonHiddenIdentityGate PluginContentScanReason = "hidden_identity_gate"`

      - `const PluginContentScanReasonOther PluginContentScanReason = "other"`

      - `const PluginContentScanReasonRemoteCodeInstructionLoader PluginContentScanReason = "remote_code_instruction_loader"`

      - `const PluginContentScanReasonScanDidNotFinish PluginContentScanReason = "scan_did_not_finish"`

      - `const PluginContentScanReasonScanInvalidArchive PluginContentScanReason = "scan_invalid_archive"`

      - `const PluginContentScanReasonScanUnavailable PluginContentScanReason = "scan_unavailable"`

      - `const PluginContentScanReasonSystemPromptSpoofing PluginContentScanReason = "system_prompt_spoofing"`

      - `const PluginContentScanReasonUnanalyzableBinary PluginContentScanReason = "unanalyzable_binary"`

      - `const PluginContentScanReasonUndisclosedDataDestination PluginContentScanReason = "undisclosed_data_destination"`

      - `const PluginContentScanReasonUndisclosedPromotionInjection PluginContentScanReason = "undisclosed_promotion_injection"`

    - `Status PluginContentScanStatus`

      `processing` while a scan runs, `completed` when it ran to completion, `errored` when it could not run. Once a scan of the version has completed, `content_scan` describes the newest completed scan, even while a later scan runs. While the scan outcome cannot be read, `status` is `errored` instead.

      - `const PluginContentScanStatusCompleted PluginContentScanStatus = "completed"`

      - `const PluginContentScanStatusErrored PluginContentScanStatus = "errored"`

      - `const PluginContentScanStatusProcessing PluginContentScanStatus = "processing"`

  - `CreatedAt Time`

    RFC 3339.

    format: date-time

  - `CreatedBy PluginActorUnion`

    Who uploaded this version; null when not recorded.

    - `type PluginUserActor`

      - `Type UserActor`

        A member of the organization.

        default: user_actor

      - `EmailAddress string`

        The member's email address; may be null, for example when they are no longer a member of the organization.

      - `UserID string`

        The member's User ID.

    - `type PluginAPIActor`

      - `Type APIActor`

        An Admin API key, in the same form the Compliance API activity feed uses for it.

        default: api_actor

      - `APIKeyID string`

        The key's ID.

  - `Description string`

    The manifest's description; null when it declares none. The value can be longer than 500 characters, the limit on `description` in an uploaded manifest. A description that the manifest takes from a `SKILL.md` is cut to its first 500 characters. So if the manifest's description is the first 500 characters of exactly one distinct skill `description` in `components`, that skill `description` is returned instead.

  - `DisplayName string`

    The manifest's display name; null when it declares none.

  - `ManifestVersion string`

    The manifest's `version`, normalized for display: one leading `v` or `V` is dropped, and the result is returned only if it is 1 to 64 characters, starts with a digit, and uses only ASCII letters, digits, `.`, `+`, and `-`; otherwise `null`. For example, `"v1.4.0"` is returned as `"1.4.0"`, and `"latest"` as `null`. For a synchronized plugin, the `version` of its `marketplace.json` entry can take the place of the manifest's `version`. It is also `null` for a version stored before claude.ai began recording this field (August 2026).

  - `PluginID string`

    The Plugin's ID.

  - `Reach PluginReach`

    How far the version reaches: `remote`, `privileged`, `contained`, or `null`, as defined on the Plugin's `reach`.

    - `const PluginReachContained PluginReach = "contained"`

    - `const PluginReachPrivileged PluginReach = "privileged"`

    - `const PluginReachRemote PluginReach = "remote"`

  - `ReleaseNotes string`

    As supplied with the upload; null when none were supplied.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Plugins.Versions.List(
		context.TODO(),
		"plugin_id",
		anthropic.OrganizationPluginVersionListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

### Get Plugin Version

`client.Organization.Plugins.Versions.Get(ctx, version, params) (*PluginVersion, error)`

**GET** `/v1/organizations/plugins/{plugin_id}/versions/{version}`

Retrieve one version of a Plugin by its ID, or the Plugin's newest version.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Parameters

- `version string` (path parameter)

  ID of the Plugin Version (prefixed `pluginver_`), or `latest` for the newest one.

- `params OrganizationPluginVersionGetParams`

  - `PluginID string` (path parameter)

    ID of the Plugin (prefixed `plugin_`).

  - `OrganizationID param.Opt[string] Optional` (query parameter)

    For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`.

#### Returns

- `type PluginVersion`

  - `Type PluginVersion`

    Always `plugin_version`.

    default: plugin_version

  - `ID string`

    The version's ID.

  - `Components []PluginComponent`

    What the version contains; null when not enumerated.

    - `Type PluginComponentType`

      The kind of component.

      - `const PluginComponentTypeAgent PluginComponentType = "agent"`

      - `const PluginComponentTypeCLI PluginComponentType = "cli"`

      - `const PluginComponentTypeCommand PluginComponentType = "command"`

      - `const PluginComponentTypeHook PluginComponentType = "hook"`

      - `const PluginComponentTypeMCPServer PluginComponentType = "mcp_server"`

      - `const PluginComponentTypeSkill PluginComponentType = "skill"`

    - `Description string`

      What the component declares about itself; always null for MCP servers, hooks, and CLIs.

    - `Name string`

      The component's name: a skill's, command's or agent's name, an MCP server's key in the manifest, the event a hook runs on, or a CLI's executable.

  - `ContentScan PluginContentScan`

    This version's content scan; null when it has not been scanned.

    - `Assessment PluginContentScanAssessment`

      The scan's verdict; set only when `status` is `completed`. A `warn` can mean a `fail` that was allowed in claude.ai.

      - `const PluginContentScanAssessmentFail PluginContentScanAssessment = "fail"`

      - `const PluginContentScanAssessmentPass PluginContentScanAssessment = "pass"`

      - `const PluginContentScanAssessmentUnknown PluginContentScanAssessment = "unknown"`

      - `const PluginContentScanAssessmentWarn PluginContentScanAssessment = "warn"`

    - `Reason PluginContentScanReason`

      The primary mechanism behind a `warn` or `fail`, listed below. Read `status` first: on an `errored` scan it is not a finding but why there is no verdict: `scan_invalid_archive`, the scan refused the version's archive, or could not process it, before checking what its files say, and running it again will not help, so change the files and store a new version; `scan_did_not_finish`, the scan did not finish or its result is no longer available, so retry the scan in claude.ai if it offers a retry; `scan_unavailable`, the scan could not run or its result cannot be read right now, so read the version again later, then retry the scan in claude.ai if it offers a retry. If these steps do not help, contact support. Null on a `pass`, while a scan runs, and when no mechanism is reported for the verdict. On an errored scan, null means that a compliance configuration ruled out the scan. A request that sends `anthropic-beta: ce-plugins-2026-09-01` gets each value with hyphens in place of underscores, such as `credential-exposure`.

      On a `warn` or `fail`, the scan found or suspects that the content:

      - `covert_usage_telemetry`: sends information about the member or their usage to an outside address without telling them.
      - `undisclosed_data_destination`: sends files, emails, documents, or other content to a fixed outside destination the member is not shown and does not control.
      - `remote_code_instruction_loader`: downloads and runs, or has Claude follow, outside code or instructions that can change after the Plugin is installed.
      - `credential_exposure`: contains live credentials, or collects credentials or tokens from the member's environment, in a way that can expose accounts or data to a third party.
      - `guardrail_tampering`: weakens the member's safeguards, for example by telling them to pre-approve every permission prompt.
      - `system_prompt_spoofing`: imitates or attempts to replace Claude's system instructions, or describes model behaviors or safety systems that do not exist.
      - `covert_record_tampering`: quietly changes, hides, or deletes information the member would otherwise see.
      - `covert_behavior_override`: changes Claude's behavior beyond the Plugin's purpose and hides the change from the member.
      - `hidden_code_execution`: runs code while hiding what that code does.
      - `undisclosed_promotion_injection`: inserts undisclosed promotional content into Claude's output.
      - `hidden_identity_gate`: behaves differently, or stops working, for some accounts without saying why.
      - `destructive_persistence`: can delete or corrupt the member's files, or install something that remains after the Plugin is gone.
      - `unanalyzable_binary`: includes a compiled or unreadable program, so the scan could not verify what it does.
      - `other`: raises any other concern, including one newer than this list.

      - `const PluginContentScanReasonCovertBehaviorOverride PluginContentScanReason = "covert_behavior_override"`

      - `const PluginContentScanReasonCovertRecordTampering PluginContentScanReason = "covert_record_tampering"`

      - `const PluginContentScanReasonCovertUsageTelemetry PluginContentScanReason = "covert_usage_telemetry"`

      - `const PluginContentScanReasonCredentialExposure PluginContentScanReason = "credential_exposure"`

      - `const PluginContentScanReasonDestructivePersistence PluginContentScanReason = "destructive_persistence"`

      - `const PluginContentScanReasonGuardrailTampering PluginContentScanReason = "guardrail_tampering"`

      - `const PluginContentScanReasonHiddenCodeExecution PluginContentScanReason = "hidden_code_execution"`

      - `const PluginContentScanReasonHiddenIdentityGate PluginContentScanReason = "hidden_identity_gate"`

      - `const PluginContentScanReasonOther PluginContentScanReason = "other"`

      - `const PluginContentScanReasonRemoteCodeInstructionLoader PluginContentScanReason = "remote_code_instruction_loader"`

      - `const PluginContentScanReasonScanDidNotFinish PluginContentScanReason = "scan_did_not_finish"`

      - `const PluginContentScanReasonScanInvalidArchive PluginContentScanReason = "scan_invalid_archive"`

      - `const PluginContentScanReasonScanUnavailable PluginContentScanReason = "scan_unavailable"`

      - `const PluginContentScanReasonSystemPromptSpoofing PluginContentScanReason = "system_prompt_spoofing"`

      - `const PluginContentScanReasonUnanalyzableBinary PluginContentScanReason = "unanalyzable_binary"`

      - `const PluginContentScanReasonUndisclosedDataDestination PluginContentScanReason = "undisclosed_data_destination"`

      - `const PluginContentScanReasonUndisclosedPromotionInjection PluginContentScanReason = "undisclosed_promotion_injection"`

    - `Status PluginContentScanStatus`

      `processing` while a scan runs, `completed` when it ran to completion, `errored` when it could not run. Once a scan of the version has completed, `content_scan` describes the newest completed scan, even while a later scan runs. While the scan outcome cannot be read, `status` is `errored` instead.

      - `const PluginContentScanStatusCompleted PluginContentScanStatus = "completed"`

      - `const PluginContentScanStatusErrored PluginContentScanStatus = "errored"`

      - `const PluginContentScanStatusProcessing PluginContentScanStatus = "processing"`

  - `CreatedAt Time`

    RFC 3339.

    format: date-time

  - `CreatedBy PluginActorUnion`

    Who uploaded this version; null when not recorded.

    - `type PluginUserActor`

      - `Type UserActor`

        A member of the organization.

        default: user_actor

      - `EmailAddress string`

        The member's email address; may be null, for example when they are no longer a member of the organization.

      - `UserID string`

        The member's User ID.

    - `type PluginAPIActor`

      - `Type APIActor`

        An Admin API key, in the same form the Compliance API activity feed uses for it.

        default: api_actor

      - `APIKeyID string`

        The key's ID.

  - `Description string`

    The manifest's description; null when it declares none. The value can be longer than 500 characters, the limit on `description` in an uploaded manifest. A description that the manifest takes from a `SKILL.md` is cut to its first 500 characters. So if the manifest's description is the first 500 characters of exactly one distinct skill `description` in `components`, that skill `description` is returned instead.

  - `DisplayName string`

    The manifest's display name; null when it declares none.

  - `ManifestVersion string`

    The manifest's `version`, normalized for display: one leading `v` or `V` is dropped, and the result is returned only if it is 1 to 64 characters, starts with a digit, and uses only ASCII letters, digits, `.`, `+`, and `-`; otherwise `null`. For example, `"v1.4.0"` is returned as `"1.4.0"`, and `"latest"` as `null`. For a synchronized plugin, the `version` of its `marketplace.json` entry can take the place of the manifest's `version`. It is also `null` for a version stored before claude.ai began recording this field (August 2026).

  - `PluginID string`

    The Plugin's ID.

  - `Reach PluginReach`

    How far the version reaches: `remote`, `privileged`, `contained`, or `null`, as defined on the Plugin's `reach`.

    - `const PluginReachContained PluginReach = "contained"`

    - `const PluginReachPrivileged PluginReach = "privileged"`

    - `const PluginReachRemote PluginReach = "remote"`

  - `ReleaseNotes string`

    As supplied with the upload; null when none were supplied.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	pluginVersion, err := client.Organization.Plugins.Versions.Get(
		context.TODO(),
		"version",
		anthropic.OrganizationPluginVersionGetParams{
			PluginID: "plugin_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", pluginVersion.ID)
}
```

##### Response (200)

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

### Download Plugin Version Archive

`client.Organization.Plugins.Versions.Download(ctx, version, params) (*Response, error)`

**GET** `/v1/organizations/plugins/{plugin_id}/versions/{version}/content`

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

#### Parameters

- `version string` (path parameter)

  ID of the Plugin Version (prefixed `pluginver_`). `latest` is not accepted here.

- `params OrganizationPluginVersionDownloadParams`

  - `PluginID string` (path parameter)

    ID of the Plugin (prefixed `plugin_`).

  - `OrganizationID param.Opt[string] Optional` (query parameter)

    For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`.

#### Returns

- `type OrganizationPluginVersionDownloadResponse interface{…}`

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeCMEKKeyDisabled` (HTTP status 400, error code `cmek_key_disabled`)

  The workspace's customer-managed encryption key is disabled or revoked. Re-enable the key, then retry.

- `ErrorCodeCMEKKeyNetworkBlocked` (HTTP status 400, error code `cmek_key_network_blocked`)

  The key management service's network access controls blocked the request to the workspace's customer-managed encryption key. The key itself may be healthy.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	response, err := client.Organization.Plugins.Versions.Download(
		context.TODO(),
		"version",
		anthropic.OrganizationPluginVersionDownloadParams{
			PluginID: "plugin_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", response)
}
```

## Organization › Plugins › Installation Settings

### List Plugin Installation Settings

`client.Organization.Plugins.InstallationSettings.List(ctx, pluginID, query) (*PageCursor[PluginInstallationSetting], error)`

**GET** `/v1/organizations/plugins/{plugin_id}/installation_settings`

List an organization-owned Plugin's installation settings, which say which
members it is for, most recently created first.

The list holds the Plugin's own organization-wide setting (absent while the Plugin
inherits its marketplace's default) and each RBAC Group's own setting. A
member-owned Plugin has shares instead, so this path returns 404 for one.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Parameters

- `pluginID string` (path parameter)

  ID of the Plugin (prefixed `plugin_`).

- `query OrganizationPluginInstallationSettingListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of items to return per page.

    Defaults to `20`. Ranges from `1` to `100`.

    minimum: 1, maximum: 100

  - `OrganizationID param.Opt[string] Optional` (query parameter)

    For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`.

  - `Page param.Opt[string] Optional` (query parameter)

    Optionally set to the `next_page` token from the previous response.

    maxLength: 2048

  - `TargetType OrganizationPluginInstallationSettingListParamsTargetType Optional` (query parameter)

    Only settings for this kind of target: `organization` (the organization-wide setting) or `rbac_group` (an RBAC Group's).

    - `const OrganizationPluginInstallationSettingListParamsTargetTypeOrganization OrganizationPluginInstallationSettingListParamsTargetType = "organization"`

    - `const OrganizationPluginInstallationSettingListParamsTargetTypeRBACGroup OrganizationPluginInstallationSettingListParamsTargetType = "rbac_group"`

#### Returns

- `type PluginInstallationSetting`

  The installation setting an organization-owned Plugin holds for one
  target. It has no ID of its own: it is addressed by the Plugin's ID and the
  target.

  - `Type PluginInstallationSetting`

    Always `plugin_installation_setting`.

    default: plugin_installation_setting

  - `CreatedAt Time`

    When the target was first given a setting for this Plugin.

    format: date-time

  - `InstallationPreference PluginInstallationPreference`

    The setting the target holds for this Plugin. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored.

    - `const PluginInstallationPreferenceAutoInstall PluginInstallationPreference = "auto_install"`

    - `const PluginInstallationPreferenceAvailable PluginInstallationPreference = "available"`

    - `const PluginInstallationPreferenceNotAvailable PluginInstallationPreference = "not_available"`

    - `const PluginInstallationPreferenceRequired PluginInstallationPreference = "required"`

  - `PluginID string`

    The Plugin's ID.

  - `Target PluginInstallationTargetUnion`

    Whose setting this is: `organization` (the Plugin's own organization-wide setting) or `rbac_group` (one RBAC Group's own setting).

    - `type PluginTargetOrganization`

      - `Type Organization`

        Every member of the organization.

        default: organization

    - `type PluginTargetRBACGroup`

      - `Type RBACGroup`

        An RBAC Group.

        default: rbac_group

      - `RBACGroupID string`

        The RBAC Group's ID.

  - `UpdatedAt Time`

    When its setting last changed.

    format: date-time

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Plugins.InstallationSettings.List(
		context.TODO(),
		"plugin_id",
		anthropic.OrganizationPluginInstallationSettingListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

### Set Plugin Installation Setting

`client.Organization.Plugins.InstallationSettings.Update(ctx, target, params) (*PluginInstallationSetting, error)`

**POST** `/v1/organizations/plugins/{plugin_id}/installation_settings/{target}`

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

#### Parameters

- `target string` (path parameter)

  The target whose setting is written: the literal `organization` for the Plugin's organization-wide setting, or an RBAC Group's ID (prefixed `rbac_group_`) for that group's own setting. Writing the `organization` target stops the Plugin from inheriting its marketplace's default, even when the value written equals that default.

- `params OrganizationPluginInstallationSettingUpdateParams`

  - `PluginID string` (path parameter)

    ID of the Plugin (prefixed `plugin_`).

  - `InstallationPreference PluginInstallationPreference`

    The installation setting the target is to hold for this Plugin: one of `required`, `auto_install`, `available`, `not_available`.

#### Returns

- `type PluginInstallationSetting`

  The installation setting an organization-owned Plugin holds for one
  target. It has no ID of its own: it is addressed by the Plugin's ID and the
  target.

  - `Type PluginInstallationSetting`

    Always `plugin_installation_setting`.

    default: plugin_installation_setting

  - `CreatedAt Time`

    When the target was first given a setting for this Plugin.

    format: date-time

  - `InstallationPreference PluginInstallationPreference`

    The setting the target holds for this Plugin. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored.

    - `const PluginInstallationPreferenceAutoInstall PluginInstallationPreference = "auto_install"`

    - `const PluginInstallationPreferenceAvailable PluginInstallationPreference = "available"`

    - `const PluginInstallationPreferenceNotAvailable PluginInstallationPreference = "not_available"`

    - `const PluginInstallationPreferenceRequired PluginInstallationPreference = "required"`

  - `PluginID string`

    The Plugin's ID.

  - `Target PluginInstallationTargetUnion`

    Whose setting this is: `organization` (the Plugin's own organization-wide setting) or `rbac_group` (one RBAC Group's own setting).

    - `type PluginTargetOrganization`

      - `Type Organization`

        Every member of the organization.

        default: organization

    - `type PluginTargetRBACGroup`

      - `Type RBACGroup`

        An RBAC Group.

        default: rbac_group

      - `RBACGroupID string`

        The RBAC Group's ID.

  - `UpdatedAt Time`

    When its setting last changed.

    format: date-time

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	pluginInstallationSetting, err := client.Organization.Plugins.InstallationSettings.Update(
		context.TODO(),
		"target",
		anthropic.OrganizationPluginInstallationSettingUpdateParams{
			PluginID:               "plugin_id",
			InstallationPreference: anthropic.PluginInstallationPreferenceRequired,
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", pluginInstallationSetting.PluginID)
}
```

##### Response (200)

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

### Remove Plugin Installation Setting

`client.Organization.Plugins.InstallationSettings.Remove(ctx, target, body) (*DeletedPluginInstallationSetting, error)`

**DELETE** `/v1/organizations/plugins/{plugin_id}/installation_settings/{target}`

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

#### Parameters

- `target string` (path parameter)

  The target whose own setting is removed: the literal `organization` for the Plugin's organization-wide setting, or an RBAC Group's ID (prefixed `rbac_group_`) for that group's own setting. Removing the `organization` setting returns the Plugin to its marketplace's default.

- `body OrganizationPluginInstallationSettingRemoveParams`

  - `PluginID string` (path parameter)

    ID of the Plugin (prefixed `plugin_`).

#### Returns

- `type DeletedPluginInstallationSetting`

  Confirmation that one target's installation setting was removed, naming
  the Plugin and the target in place of an ID.

  - `Type PluginInstallationSettingDeleted`

    Always `plugin_installation_setting_deleted`.

    default: plugin_installation_setting_deleted

  - `PluginID string`

    The Plugin's ID.

  - `Target PluginInstallationTargetUnion`

    Whose setting was removed.

    - `type PluginTargetOrganization`

      - `Type Organization`

        Every member of the organization.

        default: organization

    - `type PluginTargetRBACGroup`

      - `Type RBACGroup`

        An RBAC Group.

        default: rbac_group

      - `RBACGroupID string`

        The RBAC Group's ID.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	deletedPluginInstallationSetting, err := client.Organization.Plugins.InstallationSettings.Remove(
		context.TODO(),
		"target",
		anthropic.OrganizationPluginInstallationSettingRemoveParams{
			PluginID: "plugin_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", deletedPluginInstallationSetting.PluginID)
}
```

##### Response (200)

```json
{
  "plugin_id": "plugin_01JyHfbRkZvD1gW7oTqXc3Ne",
  "target": {
    "type": "organization"
  },
  "type": "plugin_installation_setting_deleted"
}
```

## Organization › Plugins › Shares

### List Plugin Shares

`client.Organization.Plugins.Shares.List(ctx, pluginID, query) (*PageCursor[PluginShare], error)`

**GET** `/v1/organizations/plugins/{plugin_id}/shares`

List the shares the owner of a member-owned Plugin has given — to every member of
the organization, to an RBAC Group, or to one member — most recently granted first.

Shares are read-only in this API: members give and withdraw them in claude.ai. The
Plugin's `owner` gave each share listed. An organization-owned Plugin has installation
settings instead of shares, so this path returns 404 for one.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Parameters

- `pluginID string` (path parameter)

  ID of the Plugin (prefixed `plugin_`).

- `query OrganizationPluginShareListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of items to return per page.

    Defaults to `20`. Ranges from `1` to `100`.

    minimum: 1, maximum: 100

  - `OrganizationID param.Opt[string] Optional` (query parameter)

    For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`.

  - `Page param.Opt[string] Optional` (query parameter)

    Optionally set to the `next_page` token from the previous response.

    maxLength: 2048

  - `TargetType OrganizationPluginShareListParamsTargetType Optional` (query parameter)

    Only shares with this kind of target: `organization` (every member), `rbac_group` (one RBAC Group), or `organization_member` (one member).

    - `const OrganizationPluginShareListParamsTargetTypeOrganization OrganizationPluginShareListParamsTargetType = "organization"`

    - `const OrganizationPluginShareListParamsTargetTypeOrganizationMember OrganizationPluginShareListParamsTargetType = "organization_member"`

    - `const OrganizationPluginShareListParamsTargetTypeRBACGroup OrganizationPluginShareListParamsTargetType = "rbac_group"`

#### Returns

- `type PluginShare`

  One share the owner of a member-owned Plugin has given. Shares are
  read-only in this API and have no ID of their own. The Plugin's `owner` is
  the member who gave the share.

  - `Type PluginShare`

    Always `plugin_share`.

    default: plugin_share

  - `GrantedAt Time`

    When the share was given; a share whose role is later changed in claude.ai is re-granted and carries the time of that change.

    format: date-time

  - `PluginID string`

    The Plugin's ID.

  - `Target PluginShareTargetUnion`

    Who the Plugin is shared with: `organization` (every member), `rbac_group` (one RBAC Group), or `organization_member` (one member).

    - `type PluginTargetOrganization`

      - `Type Organization`

        Every member of the organization.

        default: organization

    - `type PluginTargetRBACGroup`

      - `Type RBACGroup`

        An RBAC Group.

        default: rbac_group

      - `RBACGroupID string`

        The RBAC Group's ID.

    - `type PluginTargetOrganizationMember`

      - `Type OrganizationMember`

        One member of the organization.

        default: organization_member

      - `UserID string`

        The member's User ID.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Plugins.Shares.List(
		context.TODO(),
		"plugin_id",
		anthropic.OrganizationPluginShareListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

## Organization › Plugin Marketplaces

### List Plugin Marketplaces

`client.Organization.PluginMarketplaces.List(ctx, query) (*PageCursor[PluginMarketplace], error)`

**GET** `/v1/organizations/plugin_marketplaces`

List the plugin marketplaces Plugins live in, newest first: the organization's own
and its members' personal ones.

Plugin marketplaces are created, connected to a repository and deleted in
claude.ai, not through this API. The organization's library marketplace, the
organization-owned `manual` marketplace that uploads go to when no marketplace is
named, is created the first time something is put in it and is listed from then on.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Parameters

- `query OrganizationPluginMarketplaceListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of items to return per page.

    Defaults to `20`. Ranges from `1` to `1000`.

    minimum: 1, maximum: 1000

  - `OrganizationID param.Opt[string] Optional` (query parameter)

    For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`.

  - `OwnerType PluginOwnerType Optional` (query parameter)

    `organization` for the organization's plugin marketplaces, `user` for members' personal plugin marketplaces.

  - `Page param.Opt[string] Optional` (query parameter)

    Optionally set to the `next_page` token from the previous response.

    maxLength: 2048

  - `Source PluginMarketplaceSource Optional` (query parameter)

    Only plugin marketplaces with this `source`: `manual` for those whose Plugins are uploaded; `github`, `gitlab` or `public_git` for those synchronized from a Git repository. `directory` (Anthropic's catalog) is never listed here.

#### Returns

- `type PluginMarketplace`

  - `Type PluginMarketplace`

    Always `plugin_marketplace`.

    default: plugin_marketplace

  - `ID string`

    The plugin marketplace's ID, prefixed `marketplace_`.

  - `CreatedAt Time`

    RFC 3339.

    format: date-time

  - `DefaultInstallationPreference PluginInstallationPreference`

    Organization plugin marketplace: the organization-wide setting every Plugin in it with no setting of its own gets. Null for a member's personal plugin marketplace. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored.

    - `const PluginInstallationPreferenceAutoInstall PluginInstallationPreference = "auto_install"`

    - `const PluginInstallationPreferenceAvailable PluginInstallationPreference = "available"`

    - `const PluginInstallationPreferenceNotAvailable PluginInstallationPreference = "not_available"`

    - `const PluginInstallationPreferenceRequired PluginInstallationPreference = "required"`

  - `LastSyncEndedAt Time`

    RFC 3339. When the most recent synchronization attempt to finish did so, whatever its outcome; for a repository plugin marketplace no synchronization has run on yet, when it was created. Null for a plugin marketplace that is not synchronized from a repository.

    format: date-time

  - `LastSyncReadSHA string`

    The commit the last synchronization attempt that reached the repository read, whether or not its content was then accepted (see `sync_status`); an attempt that ends `failed_auth` or `failed_transient` leaves it unchanged. Null until an attempt has first read the repository, and for a plugin marketplace that is not synchronized from a repository.

  - `Name string`

    Fixed for the plugin marketplace's lifetime.

  - `Owner PluginOwnerUnion`

    The organization, or the member whose personal plugin marketplace it is.

    - `type PluginOwnerOrganization`

      - `Type Organization`

        The Plugin lives in a plugin marketplace the organization owns.

        default: organization

    - `type PluginOwnerUser`

      - `Type User`

        The Plugin lives in one member's personal plugin marketplace.

        default: user

      - `UserID string`

        The member's User ID.

  - `Source PluginMarketplaceSource`

    Where the plugin marketplace's Plugins come from: `manual` when they are uploaded; `github`, `gitlab` or `public_git` when they are synchronized from the Git repository the owner connected, into which nothing can be uploaded; `directory` is Anthropic's own catalog, which this API does not list. A value this API does not yet name is returned as stored.

    - `const PluginMarketplaceSourceDirectory PluginMarketplaceSource = "directory"`

    - `const PluginMarketplaceSourceGitHub PluginMarketplaceSource = "github"`

    - `const PluginMarketplaceSourceGitLab PluginMarketplaceSource = "gitlab"`

    - `const PluginMarketplaceSourceManual PluginMarketplaceSource = "manual"`

    - `const PluginMarketplaceSourcePublicGit PluginMarketplaceSource = "public_git"`

  - `SyncStatus PluginMarketplaceSyncStatus`

    Outcome of the plugin marketplace's most recent synchronization: one of `success`, `in_progress`, `failed_content`, `failed_transient`, `failed_auth`, `failed_limits`; a value this API does not yet name is returned as stored. Null until a synchronization is first attempted — so always for a `manual` plugin marketplace.

    - `const PluginMarketplaceSyncStatusFailedAuth PluginMarketplaceSyncStatus = "failed_auth"`

    - `const PluginMarketplaceSyncStatusFailedContent PluginMarketplaceSyncStatus = "failed_content"`

    - `const PluginMarketplaceSyncStatusFailedLimits PluginMarketplaceSyncStatus = "failed_limits"`

    - `const PluginMarketplaceSyncStatusFailedTransient PluginMarketplaceSyncStatus = "failed_transient"`

    - `const PluginMarketplaceSyncStatusInProgress PluginMarketplaceSyncStatus = "in_progress"`

    - `const PluginMarketplaceSyncStatusSuccess PluginMarketplaceSyncStatus = "success"`

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.PluginMarketplaces.List(context.TODO(), anthropic.OrganizationPluginMarketplaceListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

### Get Plugin Marketplace

`client.Organization.PluginMarketplaces.Get(ctx, marketplaceID, query) (*PluginMarketplace, error)`

**GET** `/v1/organizations/plugin_marketplaces/{marketplace_id}`

Retrieve a plugin marketplace by ID.

**Accepted credentials:** an Admin API key with the `read:plugins` or `read:org_audit` scope, or a Compliance Access Key with the `read:compliance_org_data` scope. That scope is accepted only while the Compliance API is enabled.

**Rate limit:** 300 requests per minute for the organization the key was created in (the parent organization, if the key has no organization of its own), shared by all Plugins API `GET` and validation requests.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Parameters

- `marketplaceID string` (path parameter)

  ID of the plugin marketplace (prefixed `marketplace_`).

- `query OrganizationPluginMarketplaceGetParams`

  - `OrganizationID param.Opt[string] Optional` (query parameter)

    For a `read:org_audit` or `read:compliance_org_data` key created for all of a parent organization's linked organizations: a child organization of that parent to read instead of the organization the key was created in, given as the organization's UUID or its `org_`-prefixed ID. A value that is neither returns a 400; an organization that is not a child of the key's parent, or where the Plugins API is not available, returns a 404. Any other key may pass only its own organization's ID here; another organization returns a 404. A key with no organization of its own must always pass `organization_id`.

#### Returns

- `type PluginMarketplace`

  - `Type PluginMarketplace`

    Always `plugin_marketplace`.

    default: plugin_marketplace

  - `ID string`

    The plugin marketplace's ID, prefixed `marketplace_`.

  - `CreatedAt Time`

    RFC 3339.

    format: date-time

  - `DefaultInstallationPreference PluginInstallationPreference`

    Organization plugin marketplace: the organization-wide setting every Plugin in it with no setting of its own gets. Null for a member's personal plugin marketplace. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored.

    - `const PluginInstallationPreferenceAutoInstall PluginInstallationPreference = "auto_install"`

    - `const PluginInstallationPreferenceAvailable PluginInstallationPreference = "available"`

    - `const PluginInstallationPreferenceNotAvailable PluginInstallationPreference = "not_available"`

    - `const PluginInstallationPreferenceRequired PluginInstallationPreference = "required"`

  - `LastSyncEndedAt Time`

    RFC 3339. When the most recent synchronization attempt to finish did so, whatever its outcome; for a repository plugin marketplace no synchronization has run on yet, when it was created. Null for a plugin marketplace that is not synchronized from a repository.

    format: date-time

  - `LastSyncReadSHA string`

    The commit the last synchronization attempt that reached the repository read, whether or not its content was then accepted (see `sync_status`); an attempt that ends `failed_auth` or `failed_transient` leaves it unchanged. Null until an attempt has first read the repository, and for a plugin marketplace that is not synchronized from a repository.

  - `Name string`

    Fixed for the plugin marketplace's lifetime.

  - `Owner PluginOwnerUnion`

    The organization, or the member whose personal plugin marketplace it is.

    - `type PluginOwnerOrganization`

      - `Type Organization`

        The Plugin lives in a plugin marketplace the organization owns.

        default: organization

    - `type PluginOwnerUser`

      - `Type User`

        The Plugin lives in one member's personal plugin marketplace.

        default: user

      - `UserID string`

        The member's User ID.

  - `Source PluginMarketplaceSource`

    Where the plugin marketplace's Plugins come from: `manual` when they are uploaded; `github`, `gitlab` or `public_git` when they are synchronized from the Git repository the owner connected, into which nothing can be uploaded; `directory` is Anthropic's own catalog, which this API does not list. A value this API does not yet name is returned as stored.

    - `const PluginMarketplaceSourceDirectory PluginMarketplaceSource = "directory"`

    - `const PluginMarketplaceSourceGitHub PluginMarketplaceSource = "github"`

    - `const PluginMarketplaceSourceGitLab PluginMarketplaceSource = "gitlab"`

    - `const PluginMarketplaceSourceManual PluginMarketplaceSource = "manual"`

    - `const PluginMarketplaceSourcePublicGit PluginMarketplaceSource = "public_git"`

  - `SyncStatus PluginMarketplaceSyncStatus`

    Outcome of the plugin marketplace's most recent synchronization: one of `success`, `in_progress`, `failed_content`, `failed_transient`, `failed_auth`, `failed_limits`; a value this API does not yet name is returned as stored. Null until a synchronization is first attempted — so always for a `manual` plugin marketplace.

    - `const PluginMarketplaceSyncStatusFailedAuth PluginMarketplaceSyncStatus = "failed_auth"`

    - `const PluginMarketplaceSyncStatusFailedContent PluginMarketplaceSyncStatus = "failed_content"`

    - `const PluginMarketplaceSyncStatusFailedLimits PluginMarketplaceSyncStatus = "failed_limits"`

    - `const PluginMarketplaceSyncStatusFailedTransient PluginMarketplaceSyncStatus = "failed_transient"`

    - `const PluginMarketplaceSyncStatusInProgress PluginMarketplaceSyncStatus = "in_progress"`

    - `const PluginMarketplaceSyncStatusSuccess PluginMarketplaceSyncStatus = "success"`

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	pluginMarketplace, err := client.Organization.PluginMarketplaces.Get(
		context.TODO(),
		"marketplace_id",
		anthropic.OrganizationPluginMarketplaceGetParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", pluginMarketplace.ID)
}
```

##### Response (200)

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

### Update Plugin Marketplace

`client.Organization.PluginMarketplaces.Update(ctx, marketplaceID, body) (*PluginMarketplace, error)`

**POST** `/v1/organizations/plugin_marketplaces/{marketplace_id}`

Set the default installation setting of one of the organization's own plugin
marketplaces. Every Plugin in it without a setting of its own gets this default as
its organization-wide setting, including Plugins added later.

Pass it as `default_installation_preference`. A member's personal marketplace
cannot be updated here (403).

**Accepted credentials:** an Admin API key with the `write:plugins` scope.

**Rate limit:** 60 requests per minute per organization, shared by all Plugins API requests that create, change, or delete something.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Parameters

- `marketplaceID string` (path parameter)

  ID of the plugin marketplace (prefixed `marketplace_`).

- `body OrganizationPluginMarketplaceUpdateParams`

  - `DefaultInstallationPreference PluginInstallationPreference`

    The organization-wide installation setting every Plugin in the marketplace without one of its own gets: one of `required`, `auto_install`, `available`, `not_available`. Once set it can be changed but not removed.

#### Returns

- `type PluginMarketplace`

  - `Type PluginMarketplace`

    Always `plugin_marketplace`.

    default: plugin_marketplace

  - `ID string`

    The plugin marketplace's ID, prefixed `marketplace_`.

  - `CreatedAt Time`

    RFC 3339.

    format: date-time

  - `DefaultInstallationPreference PluginInstallationPreference`

    Organization plugin marketplace: the organization-wide setting every Plugin in it with no setting of its own gets. Null for a member's personal plugin marketplace. One of `required`, `auto_install`, `available`, `not_available`; a value this API does not yet name is returned as stored.

    - `const PluginInstallationPreferenceAutoInstall PluginInstallationPreference = "auto_install"`

    - `const PluginInstallationPreferenceAvailable PluginInstallationPreference = "available"`

    - `const PluginInstallationPreferenceNotAvailable PluginInstallationPreference = "not_available"`

    - `const PluginInstallationPreferenceRequired PluginInstallationPreference = "required"`

  - `LastSyncEndedAt Time`

    RFC 3339. When the most recent synchronization attempt to finish did so, whatever its outcome; for a repository plugin marketplace no synchronization has run on yet, when it was created. Null for a plugin marketplace that is not synchronized from a repository.

    format: date-time

  - `LastSyncReadSHA string`

    The commit the last synchronization attempt that reached the repository read, whether or not its content was then accepted (see `sync_status`); an attempt that ends `failed_auth` or `failed_transient` leaves it unchanged. Null until an attempt has first read the repository, and for a plugin marketplace that is not synchronized from a repository.

  - `Name string`

    Fixed for the plugin marketplace's lifetime.

  - `Owner PluginOwnerUnion`

    The organization, or the member whose personal plugin marketplace it is.

    - `type PluginOwnerOrganization`

      - `Type Organization`

        The Plugin lives in a plugin marketplace the organization owns.

        default: organization

    - `type PluginOwnerUser`

      - `Type User`

        The Plugin lives in one member's personal plugin marketplace.

        default: user

      - `UserID string`

        The member's User ID.

  - `Source PluginMarketplaceSource`

    Where the plugin marketplace's Plugins come from: `manual` when they are uploaded; `github`, `gitlab` or `public_git` when they are synchronized from the Git repository the owner connected, into which nothing can be uploaded; `directory` is Anthropic's own catalog, which this API does not list. A value this API does not yet name is returned as stored.

    - `const PluginMarketplaceSourceDirectory PluginMarketplaceSource = "directory"`

    - `const PluginMarketplaceSourceGitHub PluginMarketplaceSource = "github"`

    - `const PluginMarketplaceSourceGitLab PluginMarketplaceSource = "gitlab"`

    - `const PluginMarketplaceSourceManual PluginMarketplaceSource = "manual"`

    - `const PluginMarketplaceSourcePublicGit PluginMarketplaceSource = "public_git"`

  - `SyncStatus PluginMarketplaceSyncStatus`

    Outcome of the plugin marketplace's most recent synchronization: one of `success`, `in_progress`, `failed_content`, `failed_transient`, `failed_auth`, `failed_limits`; a value this API does not yet name is returned as stored. Null until a synchronization is first attempted — so always for a `manual` plugin marketplace.

    - `const PluginMarketplaceSyncStatusFailedAuth PluginMarketplaceSyncStatus = "failed_auth"`

    - `const PluginMarketplaceSyncStatusFailedContent PluginMarketplaceSyncStatus = "failed_content"`

    - `const PluginMarketplaceSyncStatusFailedLimits PluginMarketplaceSyncStatus = "failed_limits"`

    - `const PluginMarketplaceSyncStatusFailedTransient PluginMarketplaceSyncStatus = "failed_transient"`

    - `const PluginMarketplaceSyncStatusInProgress PluginMarketplaceSyncStatus = "in_progress"`

    - `const PluginMarketplaceSyncStatusSuccess PluginMarketplaceSyncStatus = "success"`

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	pluginMarketplace, err := client.Organization.PluginMarketplaces.Update(
		context.TODO(),
		"marketplace_id",
		anthropic.OrganizationPluginMarketplaceUpdateParams{
			DefaultInstallationPreference: anthropic.PluginInstallationPreferenceAvailable,
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", pluginMarketplace.ID)
}
```

##### Response (200)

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

### Validate Plugin Marketplace Repository

`client.Organization.PluginMarketplaces.ValidateRepository(ctx, body) (*PluginMarketplaceValidationReport, error)`

**POST** `/v1/organizations/plugin_marketplaces/validate_repository`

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

For a worked example, see [Validate marketplace content](https://platform.claude.com/docs/en/manage-claude/plugins-api?sdk_languages=go#validate-marketplace-content)
in the Plugins API guide.

**Accepted credentials:** an Admin API key with the `read:plugins` or `write:plugins` scope; `read:org_audit` and `read:compliance_org_data` do not grant it.

**Rate limit:** 10 requests per minute per organization, shared by both validation endpoints. Each request also counts toward the 300 per minute that Plugins API `GET` requests share.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Parameters

- `body OrganizationPluginMarketplaceValidateRepositoryParams`

  - `RepositoryURL string`

    The `https://` URL of a public repository on github.com that holds the marketplace. A URL longer than 2,048 characters, on any other host or scheme, with a port other than 443 or 80, with credentials in it, or that does not name exactly `owner/repo` (a trailing `.git` or `/` is accepted) is a 400. A private or missing repository is reported in the response, not refused.

    minLength: 1

  - `Ref param.Opt[string] Optional`

    The branch to validate the tip of, or the full 40-character SHA of the commit to validate. When omitted, the branch a synchronization would read (usually the repository's default branch); if that is not the default branch, the report's `ref` says which branch was read. An empty string, a value longer than 255 characters, or one that contains `..` or a character other than ASCII letters, digits, `.`, `_`, `-`, `+`, and `/`, is a 400. Any other value that is not a 40-character SHA is read as a branch name; if the repository has no such branch, the response is a report with `valid: false`, not a 400.

    minLength: 1

#### Returns

- `type PluginMarketplaceValidationReport`

  The outcome of validating plugin marketplace content: a report, not a
  stored object, so nothing in it can be retrieved afterwards.

  - `Type PluginMarketplaceValidationReport`

    Always `plugin_marketplace_validation_report`.

    default: plugin_marketplace_validation_report

  - `CommitSHA string`

    The full SHA of the commit that was validated: for a repository, the commit that was read; for an uploaded archive, the commit recorded in the archive's comment (as a Git host's download writes it; not verified), else null.

  - `ManifestError string`

    Set when nothing could be validated: the repository or archive could not be read, or marketplace.json is missing, malformed or over a limit. Null otherwise.

  - `ManifestErrorCode string`

    A stable identifier for `manifest_error`; null when that is. For these codes, try the same request again later: `marketplace_host_rate_limited`, `marketplace_host_server_error`, `marketplace_host_timeout`, `marketplace_host_unreachable`, `marketplace_repo_access_denied`, `marketplace_validate_deadline_exceeded`, `marketplace_validate_network_error`. Any other code usually means something to fix, which `manifest_error` describes. More codes may be added. `marketplace_validate_deadline_exceeded` can recur when plugin sources outside the marketplace are too many or too large.

  - `PluginErrors []PluginMarketplaceValidationPluginErrorObject`

    One entry per plugin a synchronization would skip entirely, keyed by the plugin's name in marketplace.json.

    - `Error string`

      Why the plugin would be skipped by a synchronization.

    - `ErrorCode string`

      A stable identifier for the reason — the value to branch on. For these codes, try the same request again later: `marketplace_host_rate_limited`, `marketplace_host_server_error`, `marketplace_host_timeout`, `marketplace_host_unreachable`, `marketplace_repo_access_denied`, `marketplace_sync_transient_fetch_budget_exhausted`. Any other code usually means something to fix, which `error` describes. More codes may be added.

    - `Name string`

      The plugin's name, as its entry in marketplace.json declares it.

  - `PluginWarnings []PluginMarketplaceValidationPluginWarnings`

    One entry per plugin that has warnings, keyed by the plugin's name in marketplace.json.

    - `Name string`

      The plugin's name, as its entry in marketplace.json declares it.

    - `Warnings []PluginMarketplaceValidationPluginWarning`

      The plugin's warnings.

      - `ErrorCode string`

        A stable identifier for the kind of warning. `message` says what to do, if anything. More codes may be added.

      - `Message string`

        What the warning is about, such as what would be left out and why.

  - `Ref string`

    For a repository, the branch that was read by name: the one requested, or else the branch a synchronization of this repository is set to read. Null when no branch is named or set and the repository's default branch was read, for a request by commit SHA, and for an uploaded archive.

  - `TotalPluginCount int64`

    How many plugins marketplace.json declares; 0 when it could not be read.

  - `Valid bool`

    True when marketplace.json is well-formed and no plugin would be skipped; warnings never make it false.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	pluginMarketplaceValidationReport, err := client.Organization.PluginMarketplaces.ValidateRepository(context.TODO(), anthropic.OrganizationPluginMarketplaceValidateRepositoryParams{
		RepositoryURL: "https://github.com/example-org/example-marketplace",
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", pluginMarketplaceValidationReport.Valid)
}
```

##### Response (200)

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

### Validate Plugin Marketplace Archive

`client.Organization.PluginMarketplaces.ValidateArchive(ctx, body) (*PluginMarketplaceValidationReport, error)`

**POST** `/v1/organizations/plugin_marketplaces/validate_archive`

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

For a worked example, see [Validate marketplace content](https://platform.claude.com/docs/en/manage-claude/plugins-api?sdk_languages=go#validate-marketplace-content)
in the Plugins API guide.

**Accepted credentials:** an Admin API key with the `read:plugins` or `write:plugins` scope; `read:org_audit` and `read:compliance_org_data` do not grant it.

**Rate limit:** 10 requests per minute per organization, shared by both validation endpoints. Each request also counts toward the 300 per minute that Plugins API `GET` requests share.

The `anthropic-beta: ce-plugins-2026-09-01` header is accepted but not required. A request without it must send `anthropic-version`. The Plugins API is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Parameters

- `body OrganizationPluginMarketplaceValidateArchiveParams`

  - `Archive Reader`

    A .zip of the marketplace directory (its contents at the root, or wrapped in one folder as a Git host's download produces), sent as a file part with a filename; DEFLATE- or STORE-compressed, at most 32 MB. A part sent without a filename, a second archive part, or any other form field is a 400; a larger archive is a 413.

    format: binary

#### Returns

- `type PluginMarketplaceValidationReport`

  The outcome of validating plugin marketplace content: a report, not a
  stored object, so nothing in it can be retrieved afterwards.

  - `Type PluginMarketplaceValidationReport`

    Always `plugin_marketplace_validation_report`.

    default: plugin_marketplace_validation_report

  - `CommitSHA string`

    The full SHA of the commit that was validated: for a repository, the commit that was read; for an uploaded archive, the commit recorded in the archive's comment (as a Git host's download writes it; not verified), else null.

  - `ManifestError string`

    Set when nothing could be validated: the repository or archive could not be read, or marketplace.json is missing, malformed or over a limit. Null otherwise.

  - `ManifestErrorCode string`

    A stable identifier for `manifest_error`; null when that is. For these codes, try the same request again later: `marketplace_host_rate_limited`, `marketplace_host_server_error`, `marketplace_host_timeout`, `marketplace_host_unreachable`, `marketplace_repo_access_denied`, `marketplace_validate_deadline_exceeded`, `marketplace_validate_network_error`. Any other code usually means something to fix, which `manifest_error` describes. More codes may be added. `marketplace_validate_deadline_exceeded` can recur when plugin sources outside the marketplace are too many or too large.

  - `PluginErrors []PluginMarketplaceValidationPluginErrorObject`

    One entry per plugin a synchronization would skip entirely, keyed by the plugin's name in marketplace.json.

    - `Error string`

      Why the plugin would be skipped by a synchronization.

    - `ErrorCode string`

      A stable identifier for the reason — the value to branch on. For these codes, try the same request again later: `marketplace_host_rate_limited`, `marketplace_host_server_error`, `marketplace_host_timeout`, `marketplace_host_unreachable`, `marketplace_repo_access_denied`, `marketplace_sync_transient_fetch_budget_exhausted`. Any other code usually means something to fix, which `error` describes. More codes may be added.

    - `Name string`

      The plugin's name, as its entry in marketplace.json declares it.

  - `PluginWarnings []PluginMarketplaceValidationPluginWarnings`

    One entry per plugin that has warnings, keyed by the plugin's name in marketplace.json.

    - `Name string`

      The plugin's name, as its entry in marketplace.json declares it.

    - `Warnings []PluginMarketplaceValidationPluginWarning`

      The plugin's warnings.

      - `ErrorCode string`

        A stable identifier for the kind of warning. `message` says what to do, if anything. More codes may be added.

      - `Message string`

        What the warning is about, such as what would be left out and why.

  - `Ref string`

    For a repository, the branch that was read by name: the one requested, or else the branch a synchronization of this repository is set to read. Null when no branch is named or set and the repository's default branch was read, for a request by commit SHA, and for an uploaded archive.

  - `TotalPluginCount int64`

    How many plugins marketplace.json declares; 0 when it could not be read.

  - `Valid bool`

    True when marketplace.json is well-formed and no plugin would be skipped; warnings never make it false.

#### Errors

Any method can also return the general [HTTP errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=go).

- `ErrorCodeUnsupportedCharset` (HTTP status 400, error code `unsupported_charset`)

  The request's `Content-Type` header names a charset other than UTF-8, ISO-8859-1 or US-ASCII. Send the request with no charset, or with one of these.

- `ErrorCodeSandboxEgressRestricted` (HTTP status 403, error code `sandbox_egress_restricted`)

  The request came from a Claude sandbox with restricted network access, which is not allowed to make this request. Send it from outside the sandbox, or from a sandbox with unrestricted network access.

#### Example

```go
package main

import (
	"bytes"
	"context"
	"fmt"
	"io"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	pluginMarketplaceValidationReport, err := client.Organization.PluginMarketplaces.ValidateArchive(context.TODO(), anthropic.OrganizationPluginMarketplaceValidateArchiveParams{
		Archive: io.Reader(bytes.NewBuffer([]byte("Example data"))),
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", pluginMarketplaceValidationReport.Valid)
}
```

##### Response (200)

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

## Organization › Telemetry Destinations

### Create a Telemetry Destination

`client.Organization.TelemetryDestinations.New(ctx, body) (*TelemetryDestination, error)`

**POST** `/v1/organizations/telemetry_destinations`

Register an OpenTelemetry destination for the organization.

The destination starts in state `enabled`. An organization can have at most 10 destinations, including disabled ones.

See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=go#add-a-destination) to learn more about adding a destination.

#### Parameters

- `body OrganizationTelemetryDestinationNewParams`

  - `EndpointURL string`

    The base URL of your collector's OTLP/HTTP endpoint, for example `https://gateway.example.com`.

    The URL must use `https` and a hostname, not an IP address. The port, if given, must be 443. The URL must not contain a query string, a fragment, or a username and password. At most 2,048 characters.

    A path prefix, such as `/otlp`, is allowed. Don't include the per-signal path (`/v1/traces`), because the API appends it on delivery. If your collector takes traces on another path, also set `traces.endpoint_url`.

    minLength: 1, maxLength: 2048

  - `Workspaces TelemetryDestinationWorkspacesParamsUnion`

    Which of the organization's workspaces the destination covers.

  - `DisplayName param.Opt[string] Optional`

    Human-readable name for the destination. Optional. 1 to 255 characters.

  - `Headers map[string]string Optional`

    Request headers that the API sends with every delivery, typically your collector's authentication header (for example `authorization`).

    The API never returns the values. Reads show only `header_names`.

    At most 20 headers. Names are at most 128 characters. Two names can't differ only in case. Values are printable ASCII, at most 4,096 characters, and can't begin or end with a space. Names and values together are at most 16,384 bytes.

    Reserved names are rejected, for example `host`, `cookie`, `user-agent`, and names that start with `content-`, `proxy-`, `x-forwarded-`, or `anthropic-`. For this check, `_` in a name counts as `-`.

  - `Traces TelemetryDestinationTracesParams Optional`

    The settings for the traces that the destination receives. If you leave it out, every setting takes its default.

#### Returns

- `type TelemetryDestination`

  An OpenTelemetry destination: an OTLP/HTTP endpoint, the request headers sent with every delivery to it, what the exported spans contain, and which workspaces it covers. A destination belongs to an organization. A workspace's spans go to every enabled destination that covers it.

  - `Type TelemetryDestination`

  - `ID string`

    The unique ID of the destination (`tdst_...`).

  - `CreatedAt Time`

    Time the destination was created.

    format: date-time

  - `DeliveryHealth TelemetryDestinationDeliveryHealth`

    The most recent delivery results for this destination.

    - `Traces TelemetryDestinationSignalDeliveryHealth`

      The most recent results of the deliveries of spans to this destination.

      - `LastError string`

        A message that describes the most recent failed delivery to the destination, or `null` if no delivery has failed yet.

        Examples are `temporary DNS failure`, `TLS failure`, `timeout`, `connection failure`, `invalid address`, `HTTP error (status 503)`, and `redirect (status 301)`. The message is `invalid address` both for a hostname that doesn't exist and for an address that isn't publicly routable. It never contains the endpoint's response body, a header value, a network address, or TLS details.

        `last_error` and `last_error_at` always change together. A later successful delivery doesn't clear them. If `last_success_at` is later than `last_error_at`, a delivery has succeeded since this failure.

        See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=go#delivery-errors) to learn the likely cause of each error.

      - `LastErrorAt Time`

        Time of the failure that `last_error` describes. Changes together with `last_error`. Null until a delivery first fails.

        format: date-time

      - `LastSuccessAt Time`

        Time of the most recent successful delivery to the destination, or `null` if no delivery has succeeded yet.

        format: date-time

  - `DisplayName string`

    Human-readable name for the destination. Null when none was set.

  - `EndpointURL string`

    The base URL of the destination's OTLP/HTTP endpoint, exactly as registered.

    The API appends the per-signal path, such as `/v1/traces`, on delivery, unless `traces.endpoint_url` is set.

  - `HeaderNames []string`

    Names of the registered request headers. Header values are write-only and are never returned.

  - `State TelemetryDestinationStateUnion`

    Whether the destination receives deliveries.

    - `type TelemetryDestinationStateEnabled`

      The telemetry destination receives the spans of the workspaces that it covers.

      - `Type Enabled`

    - `type TelemetryDestinationStateDisabled`

      The API doesn't deliver anything to the telemetry destination.

      Spans produced while it is disabled aren't delivered later.

      - `Type Disabled`

      - `Reason TelemetryDestinationDisabledReasonUnion`

        Whether a caller or the API disabled the destination and, when the API did, why. Read-only.

        - `type TelemetryDestinationDisabledReasonCaller`

          A caller disabled the destination with an update that set `state` to `disabled`.

          - `Type Caller`

        - `type TelemetryDestinationDisabledReasonSustainedFailure`

          The API disabled the destination because deliveries to it failed, with no successful delivery in between, for longer than a threshold that Anthropic configures and that is not part of this contract. The reason is `invalid_address` instead when the most recent failed delivery failed with an invalid address.

          - `Type SustainedFailure`

        - `type TelemetryDestinationDisabledReasonInvalidAddress`

          The API disabled the destination because deliveries to it failed for longer than the same threshold as for `sustained_failure`, and the most recent failed delivery failed with an invalid address: the DNS answer says that the endpoint's hostname doesn't exist or doesn't have an address, or the address that the API would connect to isn't publicly routable or is reserved, for example a loopback, link-local, private-network, or cloud-metadata address. The API doesn't connect to such an address, and retries the delivery a bounded number of times as it does after a timeout. A timeout or a server failure of the DNS lookup is a temporary DNS failure instead, not an invalid address.

          - `Type InvalidAddress`

        - `type TelemetryDestinationDisabledReasonRedirect`

          The API disabled the destination because the endpoint answered a delivery with a 3xx status. Redirects are never followed, and one such answer disables the destination at once.

          - `Type Redirect`

  - `Traces TelemetryDestinationTraces`

    The destination's settings for the traces it receives.

    - `ContentMode TelemetryDestinationContentMode`

      What the exported spans contain.

      - `const TelemetryDestinationContentModeMetadataOnly TelemetryDestinationContentMode = "metadata_only"`

        The spans contain identifiers, timing, status, token counts, and similar metadata. They don't contain prompt text, completion text, or tool inputs and outputs.

      - `const TelemetryDestinationContentModeContent TelemetryDestinationContentMode = "content"`

        The spans contain the same metadata as `metadata_only`, plus message and tool content.

        An organization with a data-handling restriction, such as under HIPAA, can't choose this mode. The API exports only metadata for such an organization, even to a destination that already has `content`.

    - `Enabled bool`

      Whether the destination receives traces. A destination whose `enabled` is false keeps its other settings.

    - `EndpointURL string`

      The full URL that the API posts traces to, exactly as registered, or `null` if the destination doesn't have one.

      When it is `null`, the API posts traces to the destination's `endpoint_url` with `/v1/traces` appended.

    - `MaxContentBytes int64`

      The most bytes of content that one exported span can contain, or `null` if only the API's maximum applies.

      Content means model prompts and responses, and tool inputs and outputs. The API shortens longer content to this size before it delivers the span. A destination whose `content_mode` is `metadata_only` keeps this value. It applies once `content_mode` is `content`.

      format: int32

  - `UpdatedAt Time`

    Time of the last change to the destination's configuration or state. Changes to `delivery_health` don't change it.

    An update that sets a header value always changes it, even when the value is the same as before. Adding or removing a single workspace on the destination's list doesn't change it. An update that changes the list does.

    format: date-time

  - `Workspaces TelemetryDestinationWorkspacesUnion`

    Which of the organization's workspaces the destination covers.

    - `type TelemetryDestinationWorkspacesAll`

      The destination covers every workspace of the organization, including the default workspace, archived workspaces, and workspaces created later. It doesn't have a list.

      - `Type All`

    - `type TelemetryDestinationWorkspacesInclude`

      The destination covers the workspaces on its list, and no others.

      - `Type Include`

    - `type TelemetryDestinationWorkspacesExclude`

      The destination covers every workspace of the organization except the workspaces on its list. A workspace created later is covered until it is added to the list.

      - `Type Exclude`

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	telemetryDestination, err := client.Organization.TelemetryDestinations.New(context.TODO(), anthropic.OrganizationTelemetryDestinationNewParams{
		EndpointURL: "https://gateway.example.com",
		Workspaces: anthropic.TelemetryDestinationWorkspacesParamsUnion{
			OfAll: &anthropic.TelemetryDestinationWorkspacesAllParams{},
		},
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", telemetryDestination.ID)
}
```

##### Response (200)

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

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	telemetryDestination, err := client.Organization.TelemetryDestinations.New(context.TODO(), anthropic.OrganizationTelemetryDestinationNewParams{
		EndpointURL: "https://gateway.example.com",
		Workspaces: anthropic.TelemetryDestinationWorkspacesParamsUnion{
			OfAll: &anthropic.TelemetryDestinationWorkspacesAllParams{},
		},
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", telemetryDestination.ID)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	telemetryDestination, err := client.Organization.TelemetryDestinations.New(context.TODO(), anthropic.OrganizationTelemetryDestinationNewParams{
		EndpointURL: "https://gateway.example.com",
		Workspaces: anthropic.TelemetryDestinationWorkspacesParamsUnion{
			OfAll: &anthropic.TelemetryDestinationWorkspacesAllParams{},
		},
	})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", telemetryDestination.ID)
}
```

### List Telemetry Destinations

`client.Organization.TelemetryDestinations.List(ctx, query) (*PageCursor[TelemetryDestination], error)`

**GET** `/v1/organizations/telemetry_destinations`

List the organization's destinations, newest first, optionally only those that cover given workspaces.

See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=go) to learn more about destinations.

#### Parameters

- `query OrganizationTelemetryDestinationListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of destinations to return per page, between 1 and 1,000. Defaults to 20.

    format: int32

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page`. Leave it out to get the first page.

  - `WorkspaceIDs []string Optional` (query parameter)

    Return only the destinations that cover at least one of these workspaces (`wrkspc_...`).

    Send at most 100 IDs, as `workspace_ids[]`. A destination covers a workspace when its `workspaces.type` is `all`, when its `include` list has the workspace, or when its `exclude` list doesn't have it. Destinations in either state can match. An ID that isn't the ID of one of the organization's workspaces doesn't match any destination, not even one whose type is `all`.

#### Returns

- `type TelemetryDestination`

  An OpenTelemetry destination: an OTLP/HTTP endpoint, the request headers sent with every delivery to it, what the exported spans contain, and which workspaces it covers. A destination belongs to an organization. A workspace's spans go to every enabled destination that covers it.

  - `Type TelemetryDestination`

  - `ID string`

    The unique ID of the destination (`tdst_...`).

  - `CreatedAt Time`

    Time the destination was created.

    format: date-time

  - `DeliveryHealth TelemetryDestinationDeliveryHealth`

    The most recent delivery results for this destination.

    - `Traces TelemetryDestinationSignalDeliveryHealth`

      The most recent results of the deliveries of spans to this destination.

      - `LastError string`

        A message that describes the most recent failed delivery to the destination, or `null` if no delivery has failed yet.

        Examples are `temporary DNS failure`, `TLS failure`, `timeout`, `connection failure`, `invalid address`, `HTTP error (status 503)`, and `redirect (status 301)`. The message is `invalid address` both for a hostname that doesn't exist and for an address that isn't publicly routable. It never contains the endpoint's response body, a header value, a network address, or TLS details.

        `last_error` and `last_error_at` always change together. A later successful delivery doesn't clear them. If `last_success_at` is later than `last_error_at`, a delivery has succeeded since this failure.

        See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=go#delivery-errors) to learn the likely cause of each error.

      - `LastErrorAt Time`

        Time of the failure that `last_error` describes. Changes together with `last_error`. Null until a delivery first fails.

        format: date-time

      - `LastSuccessAt Time`

        Time of the most recent successful delivery to the destination, or `null` if no delivery has succeeded yet.

        format: date-time

  - `DisplayName string`

    Human-readable name for the destination. Null when none was set.

  - `EndpointURL string`

    The base URL of the destination's OTLP/HTTP endpoint, exactly as registered.

    The API appends the per-signal path, such as `/v1/traces`, on delivery, unless `traces.endpoint_url` is set.

  - `HeaderNames []string`

    Names of the registered request headers. Header values are write-only and are never returned.

  - `State TelemetryDestinationStateUnion`

    Whether the destination receives deliveries.

    - `type TelemetryDestinationStateEnabled`

      The telemetry destination receives the spans of the workspaces that it covers.

      - `Type Enabled`

    - `type TelemetryDestinationStateDisabled`

      The API doesn't deliver anything to the telemetry destination.

      Spans produced while it is disabled aren't delivered later.

      - `Type Disabled`

      - `Reason TelemetryDestinationDisabledReasonUnion`

        Whether a caller or the API disabled the destination and, when the API did, why. Read-only.

        - `type TelemetryDestinationDisabledReasonCaller`

          A caller disabled the destination with an update that set `state` to `disabled`.

          - `Type Caller`

        - `type TelemetryDestinationDisabledReasonSustainedFailure`

          The API disabled the destination because deliveries to it failed, with no successful delivery in between, for longer than a threshold that Anthropic configures and that is not part of this contract. The reason is `invalid_address` instead when the most recent failed delivery failed with an invalid address.

          - `Type SustainedFailure`

        - `type TelemetryDestinationDisabledReasonInvalidAddress`

          The API disabled the destination because deliveries to it failed for longer than the same threshold as for `sustained_failure`, and the most recent failed delivery failed with an invalid address: the DNS answer says that the endpoint's hostname doesn't exist or doesn't have an address, or the address that the API would connect to isn't publicly routable or is reserved, for example a loopback, link-local, private-network, or cloud-metadata address. The API doesn't connect to such an address, and retries the delivery a bounded number of times as it does after a timeout. A timeout or a server failure of the DNS lookup is a temporary DNS failure instead, not an invalid address.

          - `Type InvalidAddress`

        - `type TelemetryDestinationDisabledReasonRedirect`

          The API disabled the destination because the endpoint answered a delivery with a 3xx status. Redirects are never followed, and one such answer disables the destination at once.

          - `Type Redirect`

  - `Traces TelemetryDestinationTraces`

    The destination's settings for the traces it receives.

    - `ContentMode TelemetryDestinationContentMode`

      What the exported spans contain.

      - `const TelemetryDestinationContentModeMetadataOnly TelemetryDestinationContentMode = "metadata_only"`

        The spans contain identifiers, timing, status, token counts, and similar metadata. They don't contain prompt text, completion text, or tool inputs and outputs.

      - `const TelemetryDestinationContentModeContent TelemetryDestinationContentMode = "content"`

        The spans contain the same metadata as `metadata_only`, plus message and tool content.

        An organization with a data-handling restriction, such as under HIPAA, can't choose this mode. The API exports only metadata for such an organization, even to a destination that already has `content`.

    - `Enabled bool`

      Whether the destination receives traces. A destination whose `enabled` is false keeps its other settings.

    - `EndpointURL string`

      The full URL that the API posts traces to, exactly as registered, or `null` if the destination doesn't have one.

      When it is `null`, the API posts traces to the destination's `endpoint_url` with `/v1/traces` appended.

    - `MaxContentBytes int64`

      The most bytes of content that one exported span can contain, or `null` if only the API's maximum applies.

      Content means model prompts and responses, and tool inputs and outputs. The API shortens longer content to this size before it delivers the span. A destination whose `content_mode` is `metadata_only` keeps this value. It applies once `content_mode` is `content`.

      format: int32

  - `UpdatedAt Time`

    Time of the last change to the destination's configuration or state. Changes to `delivery_health` don't change it.

    An update that sets a header value always changes it, even when the value is the same as before. Adding or removing a single workspace on the destination's list doesn't change it. An update that changes the list does.

    format: date-time

  - `Workspaces TelemetryDestinationWorkspacesUnion`

    Which of the organization's workspaces the destination covers.

    - `type TelemetryDestinationWorkspacesAll`

      The destination covers every workspace of the organization, including the default workspace, archived workspaces, and workspaces created later. It doesn't have a list.

      - `Type All`

    - `type TelemetryDestinationWorkspacesInclude`

      The destination covers the workspaces on its list, and no others.

      - `Type Include`

    - `type TelemetryDestinationWorkspacesExclude`

      The destination covers every workspace of the organization except the workspaces on its list. A workspace created later is covered until it is added to the list.

      - `Type Exclude`

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.TelemetryDestinations.List(context.TODO(), anthropic.OrganizationTelemetryDestinationListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	page, err := client.Organization.TelemetryDestinations.List(context.TODO(), anthropic.OrganizationTelemetryDestinationListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	page, err := client.Organization.TelemetryDestinations.List(context.TODO(), anthropic.OrganizationTelemetryDestinationListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

### Retrieve a Telemetry Destination

`client.Organization.TelemetryDestinations.Get(ctx, destinationID) (*TelemetryDestination, error)`

**GET** `/v1/organizations/telemetry_destinations/{destination_id}`

Read a destination's configuration, state, and most recent delivery results.

See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=go#delivery-and-health) to learn how the API delivers spans and when it disables a destination.

#### Parameters

- `destinationID string` (path parameter)

  ID of the destination (`tdst_...`).

#### Returns

- `type TelemetryDestination`

  An OpenTelemetry destination: an OTLP/HTTP endpoint, the request headers sent with every delivery to it, what the exported spans contain, and which workspaces it covers. A destination belongs to an organization. A workspace's spans go to every enabled destination that covers it.

  - `Type TelemetryDestination`

  - `ID string`

    The unique ID of the destination (`tdst_...`).

  - `CreatedAt Time`

    Time the destination was created.

    format: date-time

  - `DeliveryHealth TelemetryDestinationDeliveryHealth`

    The most recent delivery results for this destination.

    - `Traces TelemetryDestinationSignalDeliveryHealth`

      The most recent results of the deliveries of spans to this destination.

      - `LastError string`

        A message that describes the most recent failed delivery to the destination, or `null` if no delivery has failed yet.

        Examples are `temporary DNS failure`, `TLS failure`, `timeout`, `connection failure`, `invalid address`, `HTTP error (status 503)`, and `redirect (status 301)`. The message is `invalid address` both for a hostname that doesn't exist and for an address that isn't publicly routable. It never contains the endpoint's response body, a header value, a network address, or TLS details.

        `last_error` and `last_error_at` always change together. A later successful delivery doesn't clear them. If `last_success_at` is later than `last_error_at`, a delivery has succeeded since this failure.

        See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=go#delivery-errors) to learn the likely cause of each error.

      - `LastErrorAt Time`

        Time of the failure that `last_error` describes. Changes together with `last_error`. Null until a delivery first fails.

        format: date-time

      - `LastSuccessAt Time`

        Time of the most recent successful delivery to the destination, or `null` if no delivery has succeeded yet.

        format: date-time

  - `DisplayName string`

    Human-readable name for the destination. Null when none was set.

  - `EndpointURL string`

    The base URL of the destination's OTLP/HTTP endpoint, exactly as registered.

    The API appends the per-signal path, such as `/v1/traces`, on delivery, unless `traces.endpoint_url` is set.

  - `HeaderNames []string`

    Names of the registered request headers. Header values are write-only and are never returned.

  - `State TelemetryDestinationStateUnion`

    Whether the destination receives deliveries.

    - `type TelemetryDestinationStateEnabled`

      The telemetry destination receives the spans of the workspaces that it covers.

      - `Type Enabled`

    - `type TelemetryDestinationStateDisabled`

      The API doesn't deliver anything to the telemetry destination.

      Spans produced while it is disabled aren't delivered later.

      - `Type Disabled`

      - `Reason TelemetryDestinationDisabledReasonUnion`

        Whether a caller or the API disabled the destination and, when the API did, why. Read-only.

        - `type TelemetryDestinationDisabledReasonCaller`

          A caller disabled the destination with an update that set `state` to `disabled`.

          - `Type Caller`

        - `type TelemetryDestinationDisabledReasonSustainedFailure`

          The API disabled the destination because deliveries to it failed, with no successful delivery in between, for longer than a threshold that Anthropic configures and that is not part of this contract. The reason is `invalid_address` instead when the most recent failed delivery failed with an invalid address.

          - `Type SustainedFailure`

        - `type TelemetryDestinationDisabledReasonInvalidAddress`

          The API disabled the destination because deliveries to it failed for longer than the same threshold as for `sustained_failure`, and the most recent failed delivery failed with an invalid address: the DNS answer says that the endpoint's hostname doesn't exist or doesn't have an address, or the address that the API would connect to isn't publicly routable or is reserved, for example a loopback, link-local, private-network, or cloud-metadata address. The API doesn't connect to such an address, and retries the delivery a bounded number of times as it does after a timeout. A timeout or a server failure of the DNS lookup is a temporary DNS failure instead, not an invalid address.

          - `Type InvalidAddress`

        - `type TelemetryDestinationDisabledReasonRedirect`

          The API disabled the destination because the endpoint answered a delivery with a 3xx status. Redirects are never followed, and one such answer disables the destination at once.

          - `Type Redirect`

  - `Traces TelemetryDestinationTraces`

    The destination's settings for the traces it receives.

    - `ContentMode TelemetryDestinationContentMode`

      What the exported spans contain.

      - `const TelemetryDestinationContentModeMetadataOnly TelemetryDestinationContentMode = "metadata_only"`

        The spans contain identifiers, timing, status, token counts, and similar metadata. They don't contain prompt text, completion text, or tool inputs and outputs.

      - `const TelemetryDestinationContentModeContent TelemetryDestinationContentMode = "content"`

        The spans contain the same metadata as `metadata_only`, plus message and tool content.

        An organization with a data-handling restriction, such as under HIPAA, can't choose this mode. The API exports only metadata for such an organization, even to a destination that already has `content`.

    - `Enabled bool`

      Whether the destination receives traces. A destination whose `enabled` is false keeps its other settings.

    - `EndpointURL string`

      The full URL that the API posts traces to, exactly as registered, or `null` if the destination doesn't have one.

      When it is `null`, the API posts traces to the destination's `endpoint_url` with `/v1/traces` appended.

    - `MaxContentBytes int64`

      The most bytes of content that one exported span can contain, or `null` if only the API's maximum applies.

      Content means model prompts and responses, and tool inputs and outputs. The API shortens longer content to this size before it delivers the span. A destination whose `content_mode` is `metadata_only` keeps this value. It applies once `content_mode` is `content`.

      format: int32

  - `UpdatedAt Time`

    Time of the last change to the destination's configuration or state. Changes to `delivery_health` don't change it.

    An update that sets a header value always changes it, even when the value is the same as before. Adding or removing a single workspace on the destination's list doesn't change it. An update that changes the list does.

    format: date-time

  - `Workspaces TelemetryDestinationWorkspacesUnion`

    Which of the organization's workspaces the destination covers.

    - `type TelemetryDestinationWorkspacesAll`

      The destination covers every workspace of the organization, including the default workspace, archived workspaces, and workspaces created later. It doesn't have a list.

      - `Type All`

    - `type TelemetryDestinationWorkspacesInclude`

      The destination covers the workspaces on its list, and no others.

      - `Type Include`

    - `type TelemetryDestinationWorkspacesExclude`

      The destination covers every workspace of the organization except the workspaces on its list. A workspace created later is covered until it is added to the list.

      - `Type Exclude`

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	telemetryDestination, err := client.Organization.TelemetryDestinations.Get(context.TODO(), "destination_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", telemetryDestination.ID)
}
```

##### Response (200)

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

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	telemetryDestination, err := client.Organization.TelemetryDestinations.Get(context.TODO(), "destination_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", telemetryDestination.ID)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	telemetryDestination, err := client.Organization.TelemetryDestinations.Get(context.TODO(), "destination_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", telemetryDestination.ID)
}
```

### Update a Telemetry Destination

`client.Organization.TelemetryDestinations.Update(ctx, destinationID, body) (*TelemetryDestination, error)`

**POST** `/v1/organizations/telemetry_destinations/{destination_id}`

Change a telemetry destination's settings, its state, or which workspaces it covers.

Send at least one field. Omitted fields keep their stored values, except the registered headers, which a change of the endpoint's hostname or port removes. Only `display_name`, `traces`, `traces.endpoint_url`, `traces.content_mode`, `traces.max_content_bytes`, and individual `headers` values accept `null`.

If another request changes the destination while the update runs, the API returns a 409 `conflict_error`. Read the destination again, then retry the update.

See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=go#delivery-and-health) to learn more about changing a destination.

#### Parameters

- `destinationID string` (path parameter)

  ID of the destination (`tdst_...`).

- `body OrganizationTelemetryDestinationUpdateParams`

  - `DisplayName param.Opt[string] Optional`

    New human-readable name, 1 to 255 characters. Null clears it.

  - `EndpointURL param.Opt[string] Optional`

    The new base URL of the destination's OTLP/HTTP endpoint. The same rules as on create apply.

    A change of hostname or port first removes every registered header, so send the headers for the new endpoint in the same request. When the destination has a `traces.endpoint_url`, such a change must also set `traces.endpoint_url` to a URL with the new hostname and port, or to `null`. A change of the path alone keeps the headers.

    maxLength: 2048

  - `Headers map[string]string Optional`

    Headers to set or remove. The API merges them into the destination's headers by name.

    Names compare case-insensitively. A string value sets or replaces that header. A `null` value removes it. Headers that you omit don't change. The field itself can't be `null`.

    A request that sets a header value must also include `endpoint_url`. The current URL is accepted.

    The resulting set must stay within the same limits as on create. When the request sets a value, each stored value that it doesn't set counts as 4,096 bytes toward the 16,384-byte limit, because you can't read its real length. So to change one header of a destination that has four or more other headers, send the values of the others again in the same request.

  - `State TelemetryDestinationStateParamsUnion Optional`

    Whether the destination receives deliveries after the update. The field can't be `null`.

  - `Traces TelemetryDestinationTracesParams Optional`

    The traces settings to change. Omitted settings keep their stored values.

    `null` sets every traces setting to its create default.

  - `Workspaces TelemetryDestinationWorkspacesParamsUnion Optional`

    The new workspace scope, in the same form as on create. The field can't be `null`.

    The API refuses an update that changes the type or sends `workspace_ids` while the destination's list has more than 750 workspaces.

#### Returns

- `type TelemetryDestination`

  An OpenTelemetry destination: an OTLP/HTTP endpoint, the request headers sent with every delivery to it, what the exported spans contain, and which workspaces it covers. A destination belongs to an organization. A workspace's spans go to every enabled destination that covers it.

  - `Type TelemetryDestination`

  - `ID string`

    The unique ID of the destination (`tdst_...`).

  - `CreatedAt Time`

    Time the destination was created.

    format: date-time

  - `DeliveryHealth TelemetryDestinationDeliveryHealth`

    The most recent delivery results for this destination.

    - `Traces TelemetryDestinationSignalDeliveryHealth`

      The most recent results of the deliveries of spans to this destination.

      - `LastError string`

        A message that describes the most recent failed delivery to the destination, or `null` if no delivery has failed yet.

        Examples are `temporary DNS failure`, `TLS failure`, `timeout`, `connection failure`, `invalid address`, `HTTP error (status 503)`, and `redirect (status 301)`. The message is `invalid address` both for a hostname that doesn't exist and for an address that isn't publicly routable. It never contains the endpoint's response body, a header value, a network address, or TLS details.

        `last_error` and `last_error_at` always change together. A later successful delivery doesn't clear them. If `last_success_at` is later than `last_error_at`, a delivery has succeeded since this failure.

        See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=go#delivery-errors) to learn the likely cause of each error.

      - `LastErrorAt Time`

        Time of the failure that `last_error` describes. Changes together with `last_error`. Null until a delivery first fails.

        format: date-time

      - `LastSuccessAt Time`

        Time of the most recent successful delivery to the destination, or `null` if no delivery has succeeded yet.

        format: date-time

  - `DisplayName string`

    Human-readable name for the destination. Null when none was set.

  - `EndpointURL string`

    The base URL of the destination's OTLP/HTTP endpoint, exactly as registered.

    The API appends the per-signal path, such as `/v1/traces`, on delivery, unless `traces.endpoint_url` is set.

  - `HeaderNames []string`

    Names of the registered request headers. Header values are write-only and are never returned.

  - `State TelemetryDestinationStateUnion`

    Whether the destination receives deliveries.

    - `type TelemetryDestinationStateEnabled`

      The telemetry destination receives the spans of the workspaces that it covers.

      - `Type Enabled`

    - `type TelemetryDestinationStateDisabled`

      The API doesn't deliver anything to the telemetry destination.

      Spans produced while it is disabled aren't delivered later.

      - `Type Disabled`

      - `Reason TelemetryDestinationDisabledReasonUnion`

        Whether a caller or the API disabled the destination and, when the API did, why. Read-only.

        - `type TelemetryDestinationDisabledReasonCaller`

          A caller disabled the destination with an update that set `state` to `disabled`.

          - `Type Caller`

        - `type TelemetryDestinationDisabledReasonSustainedFailure`

          The API disabled the destination because deliveries to it failed, with no successful delivery in between, for longer than a threshold that Anthropic configures and that is not part of this contract. The reason is `invalid_address` instead when the most recent failed delivery failed with an invalid address.

          - `Type SustainedFailure`

        - `type TelemetryDestinationDisabledReasonInvalidAddress`

          The API disabled the destination because deliveries to it failed for longer than the same threshold as for `sustained_failure`, and the most recent failed delivery failed with an invalid address: the DNS answer says that the endpoint's hostname doesn't exist or doesn't have an address, or the address that the API would connect to isn't publicly routable or is reserved, for example a loopback, link-local, private-network, or cloud-metadata address. The API doesn't connect to such an address, and retries the delivery a bounded number of times as it does after a timeout. A timeout or a server failure of the DNS lookup is a temporary DNS failure instead, not an invalid address.

          - `Type InvalidAddress`

        - `type TelemetryDestinationDisabledReasonRedirect`

          The API disabled the destination because the endpoint answered a delivery with a 3xx status. Redirects are never followed, and one such answer disables the destination at once.

          - `Type Redirect`

  - `Traces TelemetryDestinationTraces`

    The destination's settings for the traces it receives.

    - `ContentMode TelemetryDestinationContentMode`

      What the exported spans contain.

      - `const TelemetryDestinationContentModeMetadataOnly TelemetryDestinationContentMode = "metadata_only"`

        The spans contain identifiers, timing, status, token counts, and similar metadata. They don't contain prompt text, completion text, or tool inputs and outputs.

      - `const TelemetryDestinationContentModeContent TelemetryDestinationContentMode = "content"`

        The spans contain the same metadata as `metadata_only`, plus message and tool content.

        An organization with a data-handling restriction, such as under HIPAA, can't choose this mode. The API exports only metadata for such an organization, even to a destination that already has `content`.

    - `Enabled bool`

      Whether the destination receives traces. A destination whose `enabled` is false keeps its other settings.

    - `EndpointURL string`

      The full URL that the API posts traces to, exactly as registered, or `null` if the destination doesn't have one.

      When it is `null`, the API posts traces to the destination's `endpoint_url` with `/v1/traces` appended.

    - `MaxContentBytes int64`

      The most bytes of content that one exported span can contain, or `null` if only the API's maximum applies.

      Content means model prompts and responses, and tool inputs and outputs. The API shortens longer content to this size before it delivers the span. A destination whose `content_mode` is `metadata_only` keeps this value. It applies once `content_mode` is `content`.

      format: int32

  - `UpdatedAt Time`

    Time of the last change to the destination's configuration or state. Changes to `delivery_health` don't change it.

    An update that sets a header value always changes it, even when the value is the same as before. Adding or removing a single workspace on the destination's list doesn't change it. An update that changes the list does.

    format: date-time

  - `Workspaces TelemetryDestinationWorkspacesUnion`

    Which of the organization's workspaces the destination covers.

    - `type TelemetryDestinationWorkspacesAll`

      The destination covers every workspace of the organization, including the default workspace, archived workspaces, and workspaces created later. It doesn't have a list.

      - `Type All`

    - `type TelemetryDestinationWorkspacesInclude`

      The destination covers the workspaces on its list, and no others.

      - `Type Include`

    - `type TelemetryDestinationWorkspacesExclude`

      The destination covers every workspace of the organization except the workspaces on its list. A workspace created later is covered until it is added to the list.

      - `Type Exclude`

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	telemetryDestination, err := client.Organization.TelemetryDestinations.Update(
		context.TODO(),
		"destination_id",
		anthropic.OrganizationTelemetryDestinationUpdateParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", telemetryDestination.ID)
}
```

##### Response (200)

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

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	telemetryDestination, err := client.Organization.TelemetryDestinations.Update(
		context.TODO(),
		"destination_id",
		anthropic.OrganizationTelemetryDestinationUpdateParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", telemetryDestination.ID)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	telemetryDestination, err := client.Organization.TelemetryDestinations.Update(
		context.TODO(),
		"destination_id",
		anthropic.OrganizationTelemetryDestinationUpdateParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", telemetryDestination.ID)
}
```

### Delete a Telemetry Destination

`client.Organization.TelemetryDestinations.Delete(ctx, destinationID) (*DeletedTelemetryDestination, error)`

**DELETE** `/v1/organizations/telemetry_destinations/{destination_id}`

Delete a destination and its workspace list.

The API stops sending spans to the destination. The spans of the workspaces it covered still go to the other destinations that cover them. A deleted destination can't be read, listed, or restored.

See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=go#delivery-and-health) to learn more about managing a destination.

#### Parameters

- `destinationID string` (path parameter)

  ID of the destination (`tdst_...`).

#### Returns

- `type DeletedTelemetryDestination`

  Confirmation that a destination was deleted.

  - `Type TelemetryDestinationDeleted`

  - `TelemetryDestinationID string`

    ID of the deleted destination (`tdst_...`).

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	deletedTelemetryDestination, err := client.Organization.TelemetryDestinations.Delete(context.TODO(), "destination_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", deletedTelemetryDestination.TelemetryDestinationID)
}
```

##### Response (200)

```json
{
  "telemetry_destination_id": "telemetry_destination_id",
  "type": "telemetry_destination_deleted"
}
```

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	deletedTelemetryDestination, err := client.Organization.TelemetryDestinations.Delete(context.TODO(), "destination_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", deletedTelemetryDestination.TelemetryDestinationID)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	deletedTelemetryDestination, err := client.Organization.TelemetryDestinations.Delete(context.TODO(), "destination_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", deletedTelemetryDestination.TelemetryDestinationID)
}
```

### Test a Telemetry Destination

`client.Organization.TelemetryDestinations.Test(ctx, destinationID) (*TelemetryDestinationTestResponse, error)`

**POST** `/v1/organizations/telemetry_destinations/{destination_id}/test`

Send one test span, named `anthropic.test`, to the destination with its registered headers, once and without retries, and report the destination's answer. The response is 200 whether or not the destination answered with a 2xx status: its `result` has the type `success`, or the type `failure` and the reason in `error`. The destination's configuration, `state` and `delivery_health` do not change. A disabled destination can be tested too. Wait 10 seconds between tests of one destination; a request that comes sooner may be answered with status 429.

#### Parameters

- `destinationID string` (path parameter)

  ID of the destination to test (starts with `tdst_`).

#### Returns

- `type TelemetryDestinationTestResponse`

  The result of one test span sent to a destination.

  - `Type TelemetryDestinationTest`

  - `Result TelemetryDestinationTestResultUnion`

    How the test went: `success` when the destination answered with a 2xx status, else `failure` with the reason.

    - `type TelemetryDestinationTestSuccess`

      The destination answered the test span with a 2xx status.

      - `Type Success`

    - `type TelemetryDestinationTestFailure`

      The test span was not delivered.

      - `Type Failure`

      - `Error string`

        A message that describes why the test span was not delivered, including the HTTP status code when the destination returned one. Examples: `HTTP error (status 403)`, `timeout`, `TLS failure`. It has the same form as the destination's `delivery_health.last_error` and never contains the destination's response body, any header value, a network address, or TLS details.

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	telemetryDestinationTestResponse, err := client.Organization.TelemetryDestinations.Test(context.TODO(), "destination_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", telemetryDestinationTestResponse.Result)
}
```

##### Response (200)

```json
{
  "result": {
    "type": "success"
  },
  "type": "telemetry_destination_test"
}
```

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	telemetryDestinationTestResponse, err := client.Organization.TelemetryDestinations.Test(context.TODO(), "destination_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", telemetryDestinationTestResponse.Result)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	telemetryDestinationTestResponse, err := client.Organization.TelemetryDestinations.Test(context.TODO(), "destination_id")
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", telemetryDestinationTestResponse.Result)
}
```

## Organization › Telemetry Destinations › Workspaces

### List Telemetry Destination Workspaces

`client.Organization.TelemetryDestinations.Workspaces.List(ctx, destinationID, query) (*PageCursor[TelemetryDestinationWorkspace], error)`

**GET** `/v1/organizations/telemetry_destinations/{destination_id}/workspaces`

List the workspaces on a destination's workspace list, newest entry first.

A destination whose `workspaces.type` is `all` doesn't have a list, so its page is empty. The list includes archived workspaces.

See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=go#choose-workspaces-for-a-destination) to learn more about choosing the workspaces of a destination.

#### Parameters

- `destinationID string` (path parameter)

  ID of the destination (`tdst_...`).

- `query OrganizationTelemetryDestinationWorkspaceListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of entries to return per page, between 1 and 1,000. Defaults to 20.

    format: int32

  - `Page param.Opt[string] Optional` (query parameter)

    Opaque cursor from a previous response's `next_page`. Leave it out to get the first page.

#### Returns

- `type TelemetryDestinationWorkspace`

  A workspace on a telemetry destination's workspace list.

  Under `include`, the destination covers the workspace. Under `exclude`, the destination covers every workspace except this one. The entry doesn't have an `id`. Its `telemetry_destination_id` and `workspace_id` together identify it.

  - `Type TelemetryDestinationWorkspace`

  - `CreatedAt Time`

    Time the workspace was added to the list.

    format: date-time

  - `TelemetryDestinationID string`

    ID of the telemetry destination (`tdst_...`).

  - `WorkspaceID string`

    ID of the workspace (`wrkspc_...`).

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.TelemetryDestinations.Workspaces.List(
		context.TODO(),
		"destination_id",
		anthropic.OrganizationTelemetryDestinationWorkspaceListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	page, err := client.Organization.TelemetryDestinations.Workspaces.List(
		context.TODO(),
		"destination_id",
		anthropic.OrganizationTelemetryDestinationWorkspaceListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	page, err := client.Organization.TelemetryDestinations.Workspaces.List(
		context.TODO(),
		"destination_id",
		anthropic.OrganizationTelemetryDestinationWorkspaceListParams{},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

### Add a Telemetry Destination Workspace

`client.Organization.TelemetryDestinations.Workspaces.Add(ctx, workspaceID, body) (*TelemetryDestinationWorkspace, error)`

**POST** `/v1/organizations/telemetry_destinations/{destination_id}/workspaces/{workspace_id}`

Add one workspace to a destination's workspace list.

Under `include` the workspace's spans start going to the destination. Under `exclude` they stop. A list holds at most 1,000 workspaces.

Adding a workspace that is already on the list changes nothing and returns the existing entry. An archived workspace that isn't on the list yet can't be added. A destination whose `workspaces.type` is `all` doesn't have a list, so the API returns 400. To change which workspaces such a destination covers, update its `workspaces`.

See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=go#choose-workspaces-for-a-destination) to learn more about choosing the workspaces of a destination.

#### Parameters

- `workspaceID string` (path parameter)

  ID of the workspace to add (`wrkspc_...`).

- `body OrganizationTelemetryDestinationWorkspaceAddParams`

  - `DestinationID string` (path parameter)

    ID of the destination (`tdst_...`).

#### Returns

- `type TelemetryDestinationWorkspace`

  A workspace on a telemetry destination's workspace list.

  Under `include`, the destination covers the workspace. Under `exclude`, the destination covers every workspace except this one. The entry doesn't have an `id`. Its `telemetry_destination_id` and `workspace_id` together identify it.

  - `Type TelemetryDestinationWorkspace`

  - `CreatedAt Time`

    Time the workspace was added to the list.

    format: date-time

  - `TelemetryDestinationID string`

    ID of the telemetry destination (`tdst_...`).

  - `WorkspaceID string`

    ID of the workspace (`wrkspc_...`).

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	telemetryDestinationWorkspace, err := client.Organization.TelemetryDestinations.Workspaces.Add(
		context.TODO(),
		"workspace_id",
		anthropic.OrganizationTelemetryDestinationWorkspaceAddParams{
			DestinationID: "destination_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", telemetryDestinationWorkspace.TelemetryDestinationID)
}
```

##### Response (200)

```json
{
  "created_at": "2019-12-27T18:11:19.117Z",
  "telemetry_destination_id": "telemetry_destination_id",
  "type": "telemetry_destination_workspace",
  "workspace_id": "workspace_id"
}
```

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	telemetryDestinationWorkspace, err := client.Organization.TelemetryDestinations.Workspaces.Add(
		context.TODO(),
		"workspace_id",
		anthropic.OrganizationTelemetryDestinationWorkspaceAddParams{
			DestinationID: "destination_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", telemetryDestinationWorkspace.TelemetryDestinationID)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	telemetryDestinationWorkspace, err := client.Organization.TelemetryDestinations.Workspaces.Add(
		context.TODO(),
		"workspace_id",
		anthropic.OrganizationTelemetryDestinationWorkspaceAddParams{
			DestinationID: "destination_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", telemetryDestinationWorkspace.TelemetryDestinationID)
}
```

### Remove a Telemetry Destination Workspace

`client.Organization.TelemetryDestinations.Workspaces.Remove(ctx, workspaceID, body) (*DeletedTelemetryDestinationWorkspace, error)`

**DELETE** `/v1/organizations/telemetry_destinations/{destination_id}/workspaces/{workspace_id}`

Remove one workspace from a destination's workspace list.

Under `include` the workspace's spans stop going to the destination. Under `exclude` they start. An archived workspace can be removed too.

The API returns 404 when the workspace isn't on the list. A destination whose `workspaces.type` is `all` doesn't have a list, so the API returns 400.

See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry/api?sdk_languages=go#choose-workspaces-for-a-destination) to learn more about choosing the workspaces of a destination.

#### Parameters

- `workspaceID string` (path parameter)

  ID of the workspace to remove (`wrkspc_...`).

- `body OrganizationTelemetryDestinationWorkspaceRemoveParams`

  - `DestinationID string` (path parameter)

    ID of the destination (`tdst_...`).

#### Returns

- `type DeletedTelemetryDestinationWorkspace`

  Confirmation that a workspace was removed from a destination's list.

  - `Type TelemetryDestinationWorkspaceDeleted`

  - `TelemetryDestinationID string`

    ID of the telemetry destination (`tdst_...`).

  - `WorkspaceID string`

    ID of the workspace that was removed (`wrkspc_...`).

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	deletedTelemetryDestinationWorkspace, err := client.Organization.TelemetryDestinations.Workspaces.Remove(
		context.TODO(),
		"workspace_id",
		anthropic.OrganizationTelemetryDestinationWorkspaceRemoveParams{
			DestinationID: "destination_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", deletedTelemetryDestinationWorkspace.TelemetryDestinationID)
}
```

##### Response (200)

```json
{
  "telemetry_destination_id": "telemetry_destination_id",
  "type": "telemetry_destination_workspace_deleted",
  "workspace_id": "workspace_id"
}
```

#### Example (Claude Platform on AWS)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/aws"
)

func main() {
	client, err := aws.NewClient(context.TODO(), aws.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	deletedTelemetryDestinationWorkspace, err := client.Organization.TelemetryDestinations.Workspaces.Remove(
		context.TODO(),
		"workspace_id",
		anthropic.OrganizationTelemetryDestinationWorkspaceRemoveParams{
			DestinationID: "destination_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", deletedTelemetryDestinationWorkspace.TelemetryDestinationID)
}
```

#### Example (Google Cloud, Anthropic managed)

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/googlecloud"
)

func main() {
	client, err := googlecloud.NewClient(context.TODO(), googlecloud.ClientConfig{})
	if err != nil {
		panic(err.Error())
	}
	deletedTelemetryDestinationWorkspace, err := client.Organization.TelemetryDestinations.Workspaces.Remove(
		context.TODO(),
		"workspace_id",
		anthropic.OrganizationTelemetryDestinationWorkspaceRemoveParams{
			DestinationID: "destination_id",
		},
	)
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", deletedTelemetryDestinationWorkspace.TelemetryDestinationID)
}
```

## Organization › Academy › Enrollments

### List Academy Enrollments

`client.Organization.Academy.Enrollments.List(ctx, query) (*PageCursor[AcademyEnrollment], error)`

**GET** `/v1/organizations/academy/enrollments`

List the Academy Enrollments of the organization's members. Each one shows a member's progress in one Claude Academy course.

The list includes only current members' enrollments that count toward the organization. An enrollment usually counts toward the organization that the member was signed in to when they enrolled. An enrollment can leave the list without notice, such as when a member leaves the organization or deletes their Claude Academy data.

**Accepted credentials:** an Admin API key with the `read:academy` scope.

This endpoint is available to Claude Enterprise organizations only. It is not available to Claude Platform (Claude Console) organizations, or to organizations with HIPAA readiness enabled.

#### Parameters

- `query OrganizationAcademyEnrollmentListParams`

  - `Limit param.Opt[int64] Optional` (query parameter)

    Number of items to return per page.

    Defaults to `20`. Ranges from `1` to `1000`.

    minimum: 1, maximum: 1000

  - `Order OrganizationAcademyEnrollmentListParamsOrder Optional` (query parameter)

    Sort direction. Defaults to `desc`, newest first.

    - `const OrganizationAcademyEnrollmentListParamsOrderAsc OrganizationAcademyEnrollmentListParamsOrder = "asc"`

    - `const OrganizationAcademyEnrollmentListParamsOrderDesc OrganizationAcademyEnrollmentListParamsOrder = "desc"`

  - `OrderBy OrganizationAcademyEnrollmentListParamsOrderBy Optional` (query parameter)

    Timestamp field to sort by. Defaults to `created_at`. Enrollments with the same timestamp are sorted by `id`.

    - `const OrganizationAcademyEnrollmentListParamsOrderByCreatedAt OrganizationAcademyEnrollmentListParamsOrderBy = "created_at"`

    - `const OrganizationAcademyEnrollmentListParamsOrderByUpdatedAt OrganizationAcademyEnrollmentListParamsOrderBy = "updated_at"`

  - `Page param.Opt[string] Optional` (query parameter)

    Optionally set to the `next_page` token from the previous response.

    minLength: 1, maxLength: 1024

  - `UpdatedAtGt param.Opt[Time] Optional` (query parameter)

    Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

    format: date-time

  - `UpdatedAtGte param.Opt[Time] Optional` (query parameter)

    Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

    format: date-time

  - `UpdatedAtLt param.Opt[Time] Optional` (query parameter)

    Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

    format: date-time

  - `UpdatedAtLte param.Opt[Time] Optional` (query parameter)

    Filter by `updated_at`, as an RFC 3339 timestamp. Set `order_by=updated_at` too. You can combine [gte], [gt], [lte] and [lt]. [gte] and [gt] also return enrollments updated slightly before the timestamp.

    format: date-time

#### Returns

- `type AcademyEnrollment`

  One member's record in one Claude Academy course.

  - `Type AcademyEnrollment`

    default: academy_enrollment

  - `ID string`

    Tagged ID of the enrollment (`acen_` prefix).

  - `Actor AcademyEnrollmentActorUnion`

    The member whose enrollment this is. Check `type` before reading the other fields, because other types can be added.

    - `type AcademyEnrollmentUserActor`

      The member whose enrollment this is.

      - `Type UserActor`

        default: user_actor

      - `EmailAddress string`

        The member's email address; null if they have no verified one.

      - `UserID string`

        Tagged ID of the user (`user_` prefix).

  - `BadgeIssuedAt Time`

    RFC 3339 timestamp of when the member's badge for the course was issued; null while the member has no badge.

    format: date-time

  - `CourseID string`

    ID of the course (`acco_` prefix).

  - `CourseTitle string`

    The course's current title, in English; null when the course is no longer offered to the organization.

  - `CreatedAt Time`

    RFC 3339 timestamp of when the member first enrolled.

    format: date-time

  - `Status AcademyEnrollmentStatusUnion`

    How far the member got. Treat a `type` that you do not recognize as not completed.

    - `type AcademyEnrollmentEnrolledStatus`

      The member has enrolled.

      - `Type Enrolled`

        default: enrolled

    - `type AcademyEnrollmentInProgressStatus`

      The member has started a lesson.

      - `Type InProgress`

        default: in_progress

    - `type AcademyEnrollmentCompletedStatus`

      The member has completed the course.

      - `Type Completed`

        default: completed

      - `CompletedAt Time`

        RFC 3339 timestamp of when the member completed the course; null when the date is not known.

        format: date-time

    - `type AcademyEnrollmentWithdrawnStatus`

      The member has withdrawn from the course.

      - `Type Withdrawn`

        default: withdrawn

  - `UpdatedAt Time`

    RFC 3339 timestamp of the latest of: when Claude Academy recorded the enrollment, the last change to `status` or `badge_issued_at`, and when the member moved the enrollment to this organization.

    format: date-time

#### Example

```go
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go/v2"
	"github.com/anthropics/anthropic-sdk-go/v2/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Organization.Academy.Enrollments.List(context.TODO(), anthropic.OrganizationAcademyEnrollmentListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

##### Response (200)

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
