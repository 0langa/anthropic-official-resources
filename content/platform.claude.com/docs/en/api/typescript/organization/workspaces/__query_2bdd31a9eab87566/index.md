# Workspaces

API versionAPI version: 2023-06-01

LanguageLanguage: TypeScript

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/typescript/organization/workspaces).

##### Endpoints

##### [List Workspaces](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/list?version=2023-06-01)

client.organization.workspaces.list(query?, options?): Page<[Workspace](https://platform.claude.com/docs/en/api/typescript/organization/workspaces?version=2023-06-01)>

GET/v1/organizations/workspaces

##### [Create Workspace](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/create?version=2023-06-01)

client.organization.workspaces.create(body, options?): [Workspace](https://platform.claude.com/docs/en/api/typescript/organization/workspaces?version=2023-06-01)

POST/v1/organizations/workspaces

##### [Get Workspace](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/retrieve?version=2023-06-01)

client.organization.workspaces.retrieve(workspaceID, options?): [Workspace](https://platform.claude.com/docs/en/api/typescript/organization/workspaces?version=2023-06-01)

GET/v1/organizations/workspaces/{workspace\_id}

##### [Update Workspace](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/update?version=2023-06-01)

client.organization.workspaces.update(workspaceID, body, options?): [Workspace](https://platform.claude.com/docs/en/api/typescript/organization/workspaces?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}

##### [Archive Workspace](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/archive?version=2023-06-01)

client.organization.workspaces.archive(workspaceID, options?): [Workspace](https://platform.claude.com/docs/en/api/typescript/organization/workspaces?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/archive

##### Models



type AllowedInferenceGeo = "global" | "us"

One of the following:

"global"

"us"



interface DataResidency { allowed\_inference\_geos; default\_inference\_geo; workspace\_geo }



allowed\_inference\_geos: Array<[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/typescript/organization/workspaces?version=2023-06-01)> | "unrestricted"

Permitted inference geo values. 'unrestricted' means all geos are allowed.

One of the following:



Array<[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/typescript/organization/workspaces?version=2023-06-01)>

"global"

"us"

"unrestricted"



default\_inference\_geo: "global" | "us"

Default inference geo applied when requests omit the parameter.

One of the following:

"global"

"us"

workspace\_geo: "us"

Geographic region for workspace data storage. Immutable after creation.



interface DataResidencyCreateConfig { allowed\_inference\_geos; default\_inference\_geo; workspace\_geo }



allowed\_inference\_geos?: Array<[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/typescript/organization/workspaces?version=2023-06-01)> | "unrestricted" | null

Permitted inference geo values. Defaults to 'unrestricted' if omitted, which allows all geos. Use the string 'unrestricted' to allow all geos, or a list of specific geos.

One of the following:



Array<[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/typescript/organization/workspaces?version=2023-06-01)>

"global"

"us"

"unrestricted"



default\_inference\_geo?: "global" | "us" | null

Default inference geo applied when requests omit the parameter. Defaults to 'global' if omitted. Must be a member of `allowed_inference_geos` unless `allowed_inference_geos` is `"unrestricted"`.

One of the following:

"global"

"us"

workspace\_geo?: "us" | null

Geographic region for workspace data storage. Immutable after creation. Defaults to 'us' if omitted.



interface DataResidencyUpdateConfig { allowed\_inference\_geos; default\_inference\_geo }



allowed\_inference\_geos?: Array<[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/typescript/organization/workspaces?version=2023-06-01)> | "unrestricted" | null

Permitted inference geo values. Use 'unrestricted' to allow all geos, or a list of specific geos.

One of the following:



Array<[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/typescript/organization/workspaces?version=2023-06-01)>

"global"

"us"

"unrestricted"



default\_inference\_geo?: "global" | "us" | null

Default inference geo applied when requests omit the parameter. Must be a member of `allowed_inference_geos` unless `allowed_inference_geos` is `"unrestricted"`.

One of the following:

"global"

"us"



type NoBillingWorkspaceRole = "workspace\_admin" | "workspace\_developer" | "workspace\_restricted\_developer" | "workspace\_user"

One of the following:

"workspace\_admin"

"workspace\_developer"

"workspace\_restricted\_developer"

"workspace\_user"



interface Workspace { type: "workspace"; id; archived\_at; /\* 7 more \*/ }



type: "workspace"

Object type.

For Workspaces, this is always `"workspace"`.

defaultworkspace

id: string

ID of the Workspace.



archived\_at: string | null

RFC 3339 datetime string indicating when the Workspace was archived, or `null` if the Workspace is not archived.

formatdate-time

compartment\_id: string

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

created\_at: string

RFC 3339 datetime string indicating when the Workspace was created.

formatdate-time



data\_residency: [DataResidency](https://platform.claude.com/docs/en/api/typescript/organization/workspaces?version=2023-06-01) { allowed\_inference\_geos; default\_inference\_geo; workspace\_geo }

Data residency configuration.



allowed\_inference\_geos: Array<[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/typescript/organization/workspaces?version=2023-06-01)> | "unrestricted"

Permitted inference geo values. 'unrestricted' means all geos are allowed.

One of the following:



Array<[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/typescript/organization/workspaces?version=2023-06-01)>

"global"

"us"

"unrestricted"



default\_inference\_geo: "global" | "us"

Default inference geo applied when requests omit the parameter.

One of the following:

"global"

"us"

workspace\_geo: "us"

Geographic region for workspace data storage. Immutable after creation.

display\_color: string

Hex color code representing the Workspace in the Anthropic Console.

external\_key\_id: string | null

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

name: string

Name of the Workspace.

tags: Record<string, string>

User-defined tags as string key-value pairs. Keys may not begin with `anthropic`.



interface WorkspaceMember { type: "workspace\_member"; user\_id; workspace\_id; workspace\_role }



type: "workspace\_member"

Object type.

For Workspace Members, this is always `"workspace_member"`.

defaultworkspace\_member

user\_id: string

ID of the User.

workspace\_id: string

ID of the Workspace.



workspace\_role: [WorkspaceRole](https://platform.claude.com/docs/en/api/typescript/organization/workspaces?version=2023-06-01)

Role of the Workspace Member.

One of the following:

"workspace\_admin"

"workspace\_billing"

"workspace\_developer"

"workspace\_restricted\_developer"

"workspace\_user"



type WorkspaceRole = "workspace\_admin" | "workspace\_billing" | "workspace\_developer" | 2 more

One of the following:

"workspace\_admin"

"workspace\_billing"

"workspace\_developer"

"workspace\_restricted\_developer"

"workspace\_user"

#### Workspaces[Rate Limits](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/rate_limits?version=2023-06-01)

##### [List Workspace Rate Limits](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/rate_limits/list?version=2023-06-01)

client.organization.workspaces.rateLimits.list(workspaceID, query?, options?): PageCursor<[WorkspaceRateLimit](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/rate_limits?version=2023-06-01)>

GET/v1/organizations/workspaces/{workspace\_id}/rate\_limits

List a workspace's rate limits.

##### [Set Workspace Rate Limits](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/rate_limits/update?version=2023-06-01)

client.organization.workspaces.rateLimits.update(rateLimitID, params, options?): [WorkspaceRateLimit](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/rate_limits?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/rate\_limits/{rate\_limit\_id}

Set or clear rate-limit overrides for one rate-limit group in a workspace.

#### Workspaces[Members](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/members?version=2023-06-01)

##### [List Workspace Members](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/members/list?version=2023-06-01)

client.organization.workspaces.members.list(workspaceID, query?, options?): Page<[WorkspaceMember](https://platform.claude.com/docs/en/api/typescript/organization/workspaces?version=2023-06-01)>

GET/v1/organizations/workspaces/{workspace\_id}/members

##### [Create Workspace Member](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/members/add?version=2023-06-01)

client.organization.workspaces.members.add(workspaceID, body, options?): [WorkspaceMember](https://platform.claude.com/docs/en/api/typescript/organization/workspaces?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/members

##### [Get Workspace Member](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/members/retrieve?version=2023-06-01)

client.organization.workspaces.members.retrieve(userID, params, options?): [WorkspaceMember](https://platform.claude.com/docs/en/api/typescript/organization/workspaces?version=2023-06-01)

GET/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

##### [Update Workspace Member](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/members/update?version=2023-06-01)

client.organization.workspaces.members.update(userID, params, options?): [WorkspaceMember](https://platform.claude.com/docs/en/api/typescript/organization/workspaces?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

##### [Delete Workspace Member](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/members/remove?version=2023-06-01)

client.organization.workspaces.members.remove(userID, params, options?): [MemberRemoveResponse](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/members?version=2023-06-01)

DELETE/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

#### Workspaces[Service Accounts](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/service_accounts?version=2023-06-01)

##### [List Service Account Workspace Members](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/service_accounts/list?version=2023-06-01)

client.organization.workspaces.serviceAccounts.list(workspaceID, query?, options?): PageCursor<[ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/typescript/organization/service_accounts?version=2023-06-01)>

GET/v1/organizations/workspaces/{workspace\_id}/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Create Service Account Workspace Member](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/service_accounts/add?version=2023-06-01)

client.organization.workspaces.serviceAccounts.add(workspaceID, body, options?): [ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/typescript/organization/service_accounts?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Service Account Workspace Member](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/service_accounts/retrieve?version=2023-06-01)

client.organization.workspaces.serviceAccounts.retrieve(serviceAccountID, params, options?): [ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/typescript/organization/service_accounts?version=2023-06-01)

GET/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Service Account Workspace Member](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/service_accounts/update?version=2023-06-01)

client.organization.workspaces.serviceAccounts.update(serviceAccountID, params, options?): [ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/typescript/organization/service_accounts?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Delete Service Account Workspace Member](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/service_accounts/remove?version=2023-06-01)

client.organization.workspaces.serviceAccounts.remove(serviceAccountID, params, options?): [ServiceAccountRemoveResponse](https://platform.claude.com/docs/en/api/typescript/organization/workspaces/service_accounts?version=2023-06-01)

DELETE/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Ftypescript%2Forganization%2Fworkspaces+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
