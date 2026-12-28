# Workspaces

API versionAPI version: 2023-06-01

LanguageLanguage: Go

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/organization/workspaces).

##### Endpoints

##### [List Workspaces](https://platform.claude.com/docs/en/api/go/organization/workspaces/list?version=2023-06-01)

client.Organization.Workspaces.List(ctx, query) (\*Page[[Workspace](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01)], error)

GET/v1/organizations/workspaces

##### [Create Workspace](https://platform.claude.com/docs/en/api/go/organization/workspaces/create?version=2023-06-01)

client.Organization.Workspaces.New(ctx, body) (\*[Workspace](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01), error)

POST/v1/organizations/workspaces

##### [Get Workspace](https://platform.claude.com/docs/en/api/go/organization/workspaces/retrieve?version=2023-06-01)

client.Organization.Workspaces.Get(ctx, workspaceID) (\*[Workspace](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01), error)

GET/v1/organizations/workspaces/{workspace\_id}

##### [Update Workspace](https://platform.claude.com/docs/en/api/go/organization/workspaces/update?version=2023-06-01)

client.Organization.Workspaces.Update(ctx, workspaceID, body) (\*[Workspace](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01), error)

POST/v1/organizations/workspaces/{workspace\_id}

##### [Archive Workspace](https://platform.claude.com/docs/en/api/go/organization/workspaces/archive?version=2023-06-01)

client.Organization.Workspaces.Archive(ctx, workspaceID) (\*[Workspace](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01), error)

POST/v1/organizations/workspaces/{workspace\_id}/archive

##### Models



type AllowedInferenceGeo string

One of the following:

const AllowedInferenceGeoGlobal [AllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "global"

const AllowedInferenceGeoUs [AllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "us"



type DataResidency struct { AllowedInferenceGeos; DefaultInferenceGeo; WorkspaceGeo }



AllowedInferenceGeos DataResidencyAllowedInferenceGeosUnion

Permitted inference geo values. 'unrestricted' means all geos are allowed.

One of the following:



[][AllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01)

One of the following:

const AllowedInferenceGeoGlobal [AllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "global"

const AllowedInferenceGeoUs [AllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "us"

Unrestricted



DefaultInferenceGeo DataResidencyDefaultInferenceGeo

Default inference geo applied when requests omit the parameter.

One of the following:

const DataResidencyDefaultInferenceGeoGlobal DataResidencyDefaultInferenceGeo = "global"

const DataResidencyDefaultInferenceGeoUs DataResidencyDefaultInferenceGeo = "us"

WorkspaceGeo DataResidencyWorkspaceGeo

Geographic region for workspace data storage. Immutable after creation.



type DataResidencyCreateConfigParam struct { AllowedInferenceGeos; DefaultInferenceGeo; WorkspaceGeo }



AllowedInferenceGeos DataResidencyCreateConfigAllowedInferenceGeosUnionParam Optional

Permitted inference geo values. Defaults to 'unrestricted' if omitted, which allows all geos. Use the string 'unrestricted' to allow all geos, or a list of specific geos.

One of the following:



[][AllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01)

One of the following:

const AllowedInferenceGeoGlobal [AllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "global"

const AllowedInferenceGeoUs [AllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "us"

Unrestricted



DefaultInferenceGeo DataResidencyCreateConfigDefaultInferenceGeo Optional

Default inference geo applied when requests omit the parameter. Defaults to 'global' if omitted. Must be a member of `allowed_inference_geos` unless `allowed_inference_geos` is `"unrestricted"`.

One of the following:

const DataResidencyCreateConfigDefaultInferenceGeoGlobal DataResidencyCreateConfigDefaultInferenceGeo = "global"

const DataResidencyCreateConfigDefaultInferenceGeoUs DataResidencyCreateConfigDefaultInferenceGeo = "us"

WorkspaceGeo DataResidencyCreateConfigWorkspaceGeo Optional

Geographic region for workspace data storage. Immutable after creation. Defaults to 'us' if omitted.



type DataResidencyUpdateConfigParam struct { AllowedInferenceGeos; DefaultInferenceGeo }



AllowedInferenceGeos DataResidencyUpdateConfigAllowedInferenceGeosUnionParam Optional

Permitted inference geo values. Use 'unrestricted' to allow all geos, or a list of specific geos.

One of the following:



[][AllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01)

One of the following:

const AllowedInferenceGeoGlobal [AllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "global"

const AllowedInferenceGeoUs [AllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "us"

Unrestricted



DefaultInferenceGeo DataResidencyUpdateConfigDefaultInferenceGeo Optional

Default inference geo applied when requests omit the parameter. Must be a member of `allowed_inference_geos` unless `allowed_inference_geos` is `"unrestricted"`.

One of the following:

const DataResidencyUpdateConfigDefaultInferenceGeoGlobal DataResidencyUpdateConfigDefaultInferenceGeo = "global"

const DataResidencyUpdateConfigDefaultInferenceGeoUs DataResidencyUpdateConfigDefaultInferenceGeo = "us"



type NoBillingWorkspaceRole string

One of the following:

const NoBillingWorkspaceRoleWorkspaceAdmin [NoBillingWorkspaceRole](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "workspace\_admin"

const NoBillingWorkspaceRoleWorkspaceDeveloper [NoBillingWorkspaceRole](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "workspace\_developer"

const NoBillingWorkspaceRoleWorkspaceRestrictedDeveloper [NoBillingWorkspaceRole](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "workspace\_restricted\_developer"

const NoBillingWorkspaceRoleWorkspaceUser [NoBillingWorkspaceRole](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "workspace\_user"



type Workspace struct { Type: "workspace"; ID; ArchivedAt; /\* 7 more \*/ }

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

DataResidency [DataResidency](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01)

Data residency configuration.



AllowedInferenceGeos DataResidencyAllowedInferenceGeosUnion

Permitted inference geo values. 'unrestricted' means all geos are allowed.

One of the following:



[][AllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01)

One of the following:

const AllowedInferenceGeoGlobal [AllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "global"

const AllowedInferenceGeoUs [AllowedInferenceGeo](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "us"

Unrestricted



DefaultInferenceGeo DataResidencyDefaultInferenceGeo

Default inference geo applied when requests omit the parameter.

One of the following:

const DataResidencyDefaultInferenceGeoGlobal DataResidencyDefaultInferenceGeo = "global"

const DataResidencyDefaultInferenceGeoUs DataResidencyDefaultInferenceGeo = "us"

WorkspaceGeo DataResidencyWorkspaceGeo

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

type WorkspaceMember struct { Type: "workspace\_member"; UserID; WorkspaceID; WorkspaceRole }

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

WorkspaceRole [WorkspaceRole](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01)

Role of the Workspace Member.

One of the following:

const WorkspaceRoleWorkspaceAdmin [WorkspaceRole](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "workspace\_admin"

const WorkspaceRoleWorkspaceBilling [WorkspaceRole](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "workspace\_billing"

const WorkspaceRoleWorkspaceDeveloper [WorkspaceRole](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "workspace\_developer"

const WorkspaceRoleWorkspaceRestrictedDeveloper [WorkspaceRole](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "workspace\_restricted\_developer"

const WorkspaceRoleWorkspaceUser [WorkspaceRole](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "workspace\_user"



type WorkspaceRole string

One of the following:

const WorkspaceRoleWorkspaceAdmin [WorkspaceRole](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "workspace\_admin"

const WorkspaceRoleWorkspaceBilling [WorkspaceRole](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "workspace\_billing"

const WorkspaceRoleWorkspaceDeveloper [WorkspaceRole](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "workspace\_developer"

const WorkspaceRoleWorkspaceRestrictedDeveloper [WorkspaceRole](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "workspace\_restricted\_developer"

const WorkspaceRoleWorkspaceUser [WorkspaceRole](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01) = "workspace\_user"

#### Workspaces[Rate Limits](https://platform.claude.com/docs/en/api/go/organization/workspaces/rate_limits?version=2023-06-01)

##### [List Workspace Rate Limits](https://platform.claude.com/docs/en/api/go/organization/workspaces/rate_limits/list?version=2023-06-01)

client.Organization.Workspaces.RateLimits.List(ctx, workspaceID, query) (\*PageCursor[[WorkspaceRateLimit](https://platform.claude.com/docs/en/api/go/organization/workspaces/rate_limits?version=2023-06-01)], error)

GET/v1/organizations/workspaces/{workspace\_id}/rate\_limits

List a workspace's rate limits.

##### [Set Workspace Rate Limits](https://platform.claude.com/docs/en/api/go/organization/workspaces/rate_limits/update?version=2023-06-01)

client.Organization.Workspaces.RateLimits.Update(ctx, rateLimitID, params) (\*[WorkspaceRateLimit](https://platform.claude.com/docs/en/api/go/organization/workspaces/rate_limits?version=2023-06-01), error)

POST/v1/organizations/workspaces/{workspace\_id}/rate\_limits/{rate\_limit\_id}

Set or clear rate-limit overrides for one rate-limit group in a workspace.

#### Workspaces[Members](https://platform.claude.com/docs/en/api/go/organization/workspaces/members?version=2023-06-01)

##### [List Workspace Members](https://platform.claude.com/docs/en/api/go/organization/workspaces/members/list?version=2023-06-01)

client.Organization.Workspaces.Members.List(ctx, workspaceID, query) (\*Page[[WorkspaceMember](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01)], error)

GET/v1/organizations/workspaces/{workspace\_id}/members

##### [Create Workspace Member](https://platform.claude.com/docs/en/api/go/organization/workspaces/members/add?version=2023-06-01)

client.Organization.Workspaces.Members.Add(ctx, workspaceID, body) (\*[WorkspaceMember](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01), error)

POST/v1/organizations/workspaces/{workspace\_id}/members

##### [Get Workspace Member](https://platform.claude.com/docs/en/api/go/organization/workspaces/members/retrieve?version=2023-06-01)

client.Organization.Workspaces.Members.Get(ctx, userID, query) (\*[WorkspaceMember](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01), error)

GET/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

##### [Update Workspace Member](https://platform.claude.com/docs/en/api/go/organization/workspaces/members/update?version=2023-06-01)

client.Organization.Workspaces.Members.Update(ctx, userID, params) (\*[WorkspaceMember](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01), error)

POST/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

##### [Delete Workspace Member](https://platform.claude.com/docs/en/api/go/organization/workspaces/members/remove?version=2023-06-01)

client.Organization.Workspaces.Members.Remove(ctx, userID, body) (\*[OrganizationWorkspaceMemberRemoveResponse](https://platform.claude.com/docs/en/api/go/organization/workspaces/members?version=2023-06-01), error)

DELETE/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

#### Workspaces[Service Accounts](https://platform.claude.com/docs/en/api/go/organization/workspaces/service_accounts?version=2023-06-01)

##### [List Service Account Workspace Members](https://platform.claude.com/docs/en/api/go/organization/workspaces/service_accounts/list?version=2023-06-01)

client.Organization.Workspaces.ServiceAccounts.List(ctx, workspaceID, query) (\*PageCursor[[ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/go/organization/service_accounts?version=2023-06-01)], error)

GET/v1/organizations/workspaces/{workspace\_id}/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Create Service Account Workspace Member](https://platform.claude.com/docs/en/api/go/organization/workspaces/service_accounts/add?version=2023-06-01)

client.Organization.Workspaces.ServiceAccounts.Add(ctx, workspaceID, body) (\*[ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/go/organization/service_accounts?version=2023-06-01), error)

POST/v1/organizations/workspaces/{workspace\_id}/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Service Account Workspace Member](https://platform.claude.com/docs/en/api/go/organization/workspaces/service_accounts/retrieve?version=2023-06-01)

client.Organization.Workspaces.ServiceAccounts.Get(ctx, serviceAccountID, query) (\*[ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/go/organization/service_accounts?version=2023-06-01), error)

GET/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Service Account Workspace Member](https://platform.claude.com/docs/en/api/go/organization/workspaces/service_accounts/update?version=2023-06-01)

client.Organization.Workspaces.ServiceAccounts.Update(ctx, serviceAccountID, params) (\*[ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/go/organization/service_accounts?version=2023-06-01), error)

POST/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Delete Service Account Workspace Member](https://platform.claude.com/docs/en/api/go/organization/workspaces/service_accounts/remove?version=2023-06-01)

client.Organization.Workspaces.ServiceAccounts.Remove(ctx, serviceAccountID, body) (\*[OrganizationWorkspaceServiceAccountRemoveResponse](https://platform.claude.com/docs/en/api/go/organization/workspaces/service_accounts?version=2023-06-01), error)

DELETE/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Forganization%2Fworkspaces+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
