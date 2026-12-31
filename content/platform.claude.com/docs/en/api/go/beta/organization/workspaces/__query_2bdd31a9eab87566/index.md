# Workspaces

API versionAPI version: 2023-06-01

LanguageLanguage: Go

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces).

##### Endpoints

##### [List Workspaces](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/list?version=2023-06-01)

client.Beta.Organization.Workspaces.List(ctx, query) (\*Page[[BetaWorkspace](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01)], error)

GET/v1/organizations/workspaces

##### [Create Workspace](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/create?version=2023-06-01)

client.Beta.Organization.Workspaces.New(ctx, params) (\*[BetaWorkspace](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01), error)

POST/v1/organizations/workspaces

##### [Get Workspace](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/retrieve?version=2023-06-01)

client.Beta.Organization.Workspaces.Get(ctx, workspaceID) (\*[BetaWorkspace](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01), error)

GET/v1/organizations/workspaces/{workspace\_id}

##### [Update Workspace](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/update?version=2023-06-01)

client.Beta.Organization.Workspaces.Update(ctx, workspaceID, body) (\*[BetaWorkspace](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01), error)

POST/v1/organizations/workspaces/{workspace\_id}

##### [Archive Workspace](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/archive?version=2023-06-01)

client.Beta.Organization.Workspaces.Archive(ctx, workspaceID) (\*[BetaWorkspace](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01), error)

POST/v1/organizations/workspaces/{workspace\_id}/archive

##### Models



type BetaAllowedInferenceGeo string

One of the following:

const BetaAllowedInferenceGeoGlobal [BetaAllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "global"

const BetaAllowedInferenceGeoUs [BetaAllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "us"



type BetaDataResidency struct { AllowedInferenceGeos; DefaultInferenceGeo; WorkspaceGeo }



AllowedInferenceGeos BetaDataResidencyAllowedInferenceGeosUnion

Permitted inference geo values. 'unrestricted' means all geos are allowed.

One of the following:



[][BetaAllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01)

One of the following:

const BetaAllowedInferenceGeoGlobal [BetaAllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "global"

const BetaAllowedInferenceGeoUs [BetaAllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "us"

Unrestricted



DefaultInferenceGeo BetaDataResidencyDefaultInferenceGeo

Default inference geo applied when requests omit the parameter.

One of the following:

const BetaDataResidencyDefaultInferenceGeoGlobal BetaDataResidencyDefaultInferenceGeo = "global"

const BetaDataResidencyDefaultInferenceGeoUs BetaDataResidencyDefaultInferenceGeo = "us"

WorkspaceGeo BetaDataResidencyWorkspaceGeo

Geographic region for workspace data storage. Immutable after creation.



type BetaDataResidencyCreateConfigParam struct { AllowedInferenceGeos; DefaultInferenceGeo; WorkspaceGeo }



AllowedInferenceGeos BetaDataResidencyCreateConfigAllowedInferenceGeosUnionParam Optional

Permitted inference geo values. Defaults to 'unrestricted' if omitted, which allows all geos. Use the string 'unrestricted' to allow all geos, or a list of specific geos.

One of the following:



[][BetaAllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01)

One of the following:

const BetaAllowedInferenceGeoGlobal [BetaAllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "global"

const BetaAllowedInferenceGeoUs [BetaAllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "us"

Unrestricted



DefaultInferenceGeo BetaDataResidencyCreateConfigDefaultInferenceGeo Optional

Default inference geo applied when requests omit the parameter. Defaults to 'global' if omitted. Must be a member of `allowed_inference_geos` unless `allowed_inference_geos` is `"unrestricted"`.

One of the following:

const BetaDataResidencyCreateConfigDefaultInferenceGeoGlobal BetaDataResidencyCreateConfigDefaultInferenceGeo = "global"

const BetaDataResidencyCreateConfigDefaultInferenceGeoUs BetaDataResidencyCreateConfigDefaultInferenceGeo = "us"

WorkspaceGeo BetaDataResidencyCreateConfigWorkspaceGeo Optional

Geographic region for workspace data storage. Immutable after creation. Defaults to 'us' if omitted.



type BetaDataResidencyUpdateConfigParam struct { AllowedInferenceGeos; DefaultInferenceGeo }



AllowedInferenceGeos BetaDataResidencyUpdateConfigAllowedInferenceGeosUnionParam Optional

Permitted inference geo values. Use 'unrestricted' to allow all geos, or a list of specific geos.

One of the following:



[][BetaAllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01)

One of the following:

const BetaAllowedInferenceGeoGlobal [BetaAllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "global"

const BetaAllowedInferenceGeoUs [BetaAllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "us"

Unrestricted



DefaultInferenceGeo BetaDataResidencyUpdateConfigDefaultInferenceGeo Optional

Default inference geo applied when requests omit the parameter. Must be a member of `allowed_inference_geos` unless `allowed_inference_geos` is `"unrestricted"`.

One of the following:

const BetaDataResidencyUpdateConfigDefaultInferenceGeoGlobal BetaDataResidencyUpdateConfigDefaultInferenceGeo = "global"

const BetaDataResidencyUpdateConfigDefaultInferenceGeoUs BetaDataResidencyUpdateConfigDefaultInferenceGeo = "us"



type BetaNoBillingWorkspaceRole string

One of the following:

const BetaNoBillingWorkspaceRoleWorkspaceAdmin [BetaNoBillingWorkspaceRole](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "workspace\_admin"

const BetaNoBillingWorkspaceRoleWorkspaceDeveloper [BetaNoBillingWorkspaceRole](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "workspace\_developer"

const BetaNoBillingWorkspaceRoleWorkspaceRestrictedDeveloper [BetaNoBillingWorkspaceRole](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "workspace\_restricted\_developer"

const BetaNoBillingWorkspaceRoleWorkspaceUser [BetaNoBillingWorkspaceRole](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "workspace\_user"



type BetaWorkspace struct { Type: "workspace"; ID; ArchivedAt; /\* 7 more \*/ }



Type Workspace

Object type.

For Workspaces, this is always `"workspace"`.

defaultworkspace

ID string

ID of the Workspace.



ArchivedAt Time

RFC 3339 datetime string indicating when the Workspace was archived, or `null` if the Workspace is not archived.

formatdate-time

CompartmentID string

Identifier for this Workspace's encryption compartment. When you configure a
customer-managed encryption key (CMEK) on AWS, reference this value in your
KMS key-policy condition so the key is scoped to this compartment. On GCP and
Azure, Anthropic enforces the compartment binding automatically; you do not
need to reference this value in your key configuration. See the CMEK
integration guide for the required key configuration; unless your organization
is on Claude Platform on AWS, it includes a separate value used during key
validation. On Claude Platform on AWS there is no separate validation value:
the key is validated against this Workspace's own value when it is attached, so
if your key policy uses the compartment condition, add this value to it before
attaching the key.



CreatedAt Time

RFC 3339 datetime string indicating when the Workspace was created.

formatdate-time



DataResidency [BetaDataResidency](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01)

Data residency configuration.



AllowedInferenceGeos BetaDataResidencyAllowedInferenceGeosUnion

Permitted inference geo values. 'unrestricted' means all geos are allowed.

One of the following:



[][BetaAllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01)

One of the following:

const BetaAllowedInferenceGeoGlobal [BetaAllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "global"

const BetaAllowedInferenceGeoUs [BetaAllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "us"

Unrestricted



DefaultInferenceGeo BetaDataResidencyDefaultInferenceGeo

Default inference geo applied when requests omit the parameter.

One of the following:

const BetaDataResidencyDefaultInferenceGeoGlobal BetaDataResidencyDefaultInferenceGeo = "global"

const BetaDataResidencyDefaultInferenceGeoUs BetaDataResidencyDefaultInferenceGeo = "us"

WorkspaceGeo BetaDataResidencyWorkspaceGeo

Geographic region for workspace data storage. Immutable after creation.

DisplayColor string

Hex color code representing the Workspace in the Anthropic Console.

ExternalKeyID string

ID of the customer-managed encryption key (CMEK) configuration to use for this
Workspace. Setting this field requires CMEK to be enabled for your
organization. When set, data stored for this Workspace is encrypted with the
referenced key. Create key configurations with the External Keys API. On
Claude Platform on AWS the value is the AWS KMS key ARN, and the key must be a
single-Region key in the same AWS account and Region as the Workspace. On that
platform the key is validated against this Workspace when it is attached, so a
key-policy problem is reported as an error on this request. This field is write-once:
once a key is attached to a Workspace it cannot be detached or replaced. To
rotate key material, rotate the underlying key on your cloud KMS; the
`external_key_id` stays the same.

Name string

Name of the Workspace.

Tags map[string]string

User-defined tags as string key-value pairs. Keys may not begin with `anthropic`.



type BetaWorkspaceMember struct { Type: "workspace\_member"; UserID; WorkspaceID; WorkspaceRole }



Type WorkspaceMember

Object type.

For Workspace Members, this is always `"workspace_member"`.

defaultworkspace\_member

UserID string

ID of the User.

WorkspaceID string

ID of the Workspace.



WorkspaceRole [BetaWorkspaceRole](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01)

Role of the Workspace Member.

One of the following:

const BetaWorkspaceRoleWorkspaceAdmin [BetaWorkspaceRole](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "workspace\_admin"

const BetaWorkspaceRoleWorkspaceBilling [BetaWorkspaceRole](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "workspace\_billing"

const BetaWorkspaceRoleWorkspaceDeveloper [BetaWorkspaceRole](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "workspace\_developer"

const BetaWorkspaceRoleWorkspaceRestrictedDeveloper [BetaWorkspaceRole](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "workspace\_restricted\_developer"

const BetaWorkspaceRoleWorkspaceUser [BetaWorkspaceRole](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "workspace\_user"



type BetaWorkspaceRole string

One of the following:

const BetaWorkspaceRoleWorkspaceAdmin [BetaWorkspaceRole](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "workspace\_admin"

const BetaWorkspaceRoleWorkspaceBilling [BetaWorkspaceRole](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "workspace\_billing"

const BetaWorkspaceRoleWorkspaceDeveloper [BetaWorkspaceRole](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "workspace\_developer"

const BetaWorkspaceRoleWorkspaceRestrictedDeveloper [BetaWorkspaceRole](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "workspace\_restricted\_developer"

const BetaWorkspaceRoleWorkspaceUser [BetaWorkspaceRole](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01) = "workspace\_user"

#### Workspaces[Rate Limits](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/rate_limits?version=2023-06-01)

##### [List Workspace Rate Limits](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/rate_limits/list?version=2023-06-01)

client.Beta.Organization.Workspaces.RateLimits.List(ctx, workspaceID, query) (\*PageCursor[[BetaWorkspaceRateLimit](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/rate_limits?version=2023-06-01)], error)

GET/v1/organizations/workspaces/{workspace\_id}/rate\_limits

List a workspace's rate limits.

##### [Set Workspace Rate Limits](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/rate_limits/update?version=2023-06-01)

client.Beta.Organization.Workspaces.RateLimits.Update(ctx, rateLimitID, params) (\*[BetaWorkspaceRateLimit](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/rate_limits?version=2023-06-01), error)

POST/v1/organizations/workspaces/{workspace\_id}/rate\_limits/{rate\_limit\_id}

Set or clear rate-limit overrides for one rate-limit group in a workspace.

#### Workspaces[Members](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/members?version=2023-06-01)

##### [List Workspace Members](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/members/list?version=2023-06-01)

client.Beta.Organization.Workspaces.Members.List(ctx, workspaceID, query) (\*Page[[BetaWorkspaceMember](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01)], error)

GET/v1/organizations/workspaces/{workspace\_id}/members

##### [Create Workspace Member](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/members/add?version=2023-06-01)

client.Beta.Organization.Workspaces.Members.Add(ctx, workspaceID, body) (\*[BetaWorkspaceMember](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01), error)

POST/v1/organizations/workspaces/{workspace\_id}/members

##### [Get Workspace Member](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/members/retrieve?version=2023-06-01)

client.Beta.Organization.Workspaces.Members.Get(ctx, userID, query) (\*[BetaWorkspaceMember](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01), error)

GET/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

##### [Update Workspace Member](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/members/update?version=2023-06-01)

client.Beta.Organization.Workspaces.Members.Update(ctx, userID, params) (\*[BetaWorkspaceMember](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01), error)

POST/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

##### [Delete Workspace Member](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/members/remove?version=2023-06-01)

client.Beta.Organization.Workspaces.Members.Remove(ctx, userID, body) (\*[BetaOrganizationWorkspaceMemberRemoveResponse](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/members?version=2023-06-01), error)

DELETE/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

#### Workspaces[Service Accounts](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/service_accounts?version=2023-06-01)

##### [List Service Account Workspace Members](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/service_accounts/list?version=2023-06-01)

client.Beta.Organization.Workspaces.ServiceAccounts.List(ctx, workspaceID, params) (\*PageCursor[[BetaServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts?version=2023-06-01)], error)

GET/v1/organizations/workspaces/{workspace\_id}/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Create Service Account Workspace Member](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/service_accounts/add?version=2023-06-01)

client.Beta.Organization.Workspaces.ServiceAccounts.Add(ctx, workspaceID, params) (\*[BetaServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts?version=2023-06-01), error)

POST/v1/organizations/workspaces/{workspace\_id}/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Service Account Workspace Member](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/service_accounts/retrieve?version=2023-06-01)

client.Beta.Organization.Workspaces.ServiceAccounts.Get(ctx, serviceAccountID, params) (\*[BetaServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts?version=2023-06-01), error)

GET/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Service Account Workspace Member](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/service_accounts/update?version=2023-06-01)

client.Beta.Organization.Workspaces.ServiceAccounts.Update(ctx, serviceAccountID, params) (\*[BetaServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts?version=2023-06-01), error)

POST/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Delete Service Account Workspace Member](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/service_accounts/remove?version=2023-06-01)

client.Beta.Organization.Workspaces.ServiceAccounts.Remove(ctx, serviceAccountID, params) (\*[BetaOrganizationWorkspaceServiceAccountRemoveResponse](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/service_accounts?version=2023-06-01), error)

DELETE/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fworkspaces+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
