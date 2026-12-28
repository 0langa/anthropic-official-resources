# Workspaces

API versionAPI version: 2023-06-01

LanguageLanguage: Python

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/python/organization/workspaces).

##### Endpoints

##### [List Workspaces](https://platform.claude.com/docs/en/api/python/organization/workspaces/list?version=2023-06-01)

organization.workspaces.list(\*\*kwargs) -> SyncPage[[Workspace](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)]

GET/v1/organizations/workspaces

##### [Create Workspace](https://platform.claude.com/docs/en/api/python/organization/workspaces/create?version=2023-06-01)

organization.workspaces.create(\*\*kwargs) -> [Workspace](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)

POST/v1/organizations/workspaces

##### [Get Workspace](https://platform.claude.com/docs/en/api/python/organization/workspaces/retrieve?version=2023-06-01)

organization.workspaces.retrieve(workspace\_id) -> [Workspace](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)

GET/v1/organizations/workspaces/{workspace\_id}

##### [Update Workspace](https://platform.claude.com/docs/en/api/python/organization/workspaces/update?version=2023-06-01)

organization.workspaces.update(workspace\_id, \*\*kwargs) -> [Workspace](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}

##### [Archive Workspace](https://platform.claude.com/docs/en/api/python/organization/workspaces/archive?version=2023-06-01)

organization.workspaces.archive(workspace\_id) -> [Workspace](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/archive

##### Models



type AllowedInferenceGeo = Literal["global", "us"]

One of the following:

"global"

"us"



class DataResidency: allowed\_inference\_geos; default\_inference\_geo; workspace\_geo



allowed\_inference\_geos: Union[List[[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)], Literal["unrestricted"]]

Permitted inference geo values. 'unrestricted' means all geos are allowed.

One of the following:



List[[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)]

One of the following:

"global"

"us"

"unrestricted"



default\_inference\_geo: Literal["global", "us"]

Default inference geo applied when requests omit the parameter.

One of the following:

"global"

"us"

workspace\_geo: Literal["us"]

Geographic region for workspace data storage. Immutable after creation.



class DataResidencyCreateConfigParam: allowed\_inference\_geos; default\_inference\_geo; workspace\_geo



allowed\_inference\_geos: Optional[Union[List[[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)], Literal["unrestricted"], null]]

Permitted inference geo values. Defaults to 'unrestricted' if omitted, which allows all geos. Use the string 'unrestricted' to allow all geos, or a list of specific geos.

One of the following:



List[[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)]

One of the following:

"global"

"us"

"unrestricted"



default\_inference\_geo: Optional[Literal["global", "us"]]

Default inference geo applied when requests omit the parameter. Defaults to 'global' if omitted. Must be a member of `allowed_inference_geos` unless `allowed_inference_geos` is `"unrestricted"`.

One of the following:

"global"

"us"

workspace\_geo: Optional[Literal["us"]]

Geographic region for workspace data storage. Immutable after creation. Defaults to 'us' if omitted.



class DataResidencyUpdateConfigParam: allowed\_inference\_geos; default\_inference\_geo



allowed\_inference\_geos: Optional[Union[List[[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)], Literal["unrestricted"], null]]

Permitted inference geo values. Use 'unrestricted' to allow all geos, or a list of specific geos.

One of the following:



List[[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)]

One of the following:

"global"

"us"

"unrestricted"



default\_inference\_geo: Optional[Literal["global", "us"]]

Default inference geo applied when requests omit the parameter. Must be a member of `allowed_inference_geos` unless `allowed_inference_geos` is `"unrestricted"`.

One of the following:

"global"

"us"



type NoBillingWorkspaceRole = Literal["workspace\_admin", "workspace\_developer", "workspace\_restricted\_developer", "workspace\_user"]

One of the following:

"workspace\_admin"

"workspace\_developer"

"workspace\_restricted\_developer"

"workspace\_user"



class Workspace: type: "workspace"; id; archived\_at; ... # 7 more



type: Literal["workspace"]

Object type.

For Workspaces, this is always `"workspace"`.

defaultworkspace

id: str

ID of the Workspace.



archived\_at: Optional[datetime]

RFC 3339 datetime string indicating when the Workspace was archived, or `null` if the Workspace is not archived.

formatdate-time

compartment\_id: str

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

created\_at: datetime

RFC 3339 datetime string indicating when the Workspace was created.

formatdate-time



data\_residency: [DataResidency](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)

Data residency configuration.



allowed\_inference\_geos: Union[List[[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)], Literal["unrestricted"]]

Permitted inference geo values. 'unrestricted' means all geos are allowed.

One of the following:



List[[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)]

One of the following:

"global"

"us"

"unrestricted"



default\_inference\_geo: Literal["global", "us"]

Default inference geo applied when requests omit the parameter.

One of the following:

"global"

"us"

workspace\_geo: Literal["us"]

Geographic region for workspace data storage. Immutable after creation.

display\_color: str

Hex color code representing the Workspace in the Anthropic Console.

external\_key\_id: Optional[str]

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

name: str

Name of the Workspace.

tags: Dict[str, str]

User-defined tags as string key-value pairs. Keys may not begin with `anthropic`.



class WorkspaceMember: type: "workspace\_member"; user\_id; workspace\_id; workspace\_role



type: Literal["workspace\_member"]

Object type.

For Workspace Members, this is always `"workspace_member"`.

defaultworkspace\_member

user\_id: str

ID of the User.

workspace\_id: str

ID of the Workspace.



workspace\_role: [WorkspaceRole](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)

Role of the Workspace Member.

One of the following:

"workspace\_admin"

"workspace\_billing"

"workspace\_developer"

"workspace\_restricted\_developer"

"workspace\_user"



type WorkspaceRole = Literal["workspace\_admin", "workspace\_billing", "workspace\_developer", 2 more]

One of the following:

"workspace\_admin"

"workspace\_billing"

"workspace\_developer"

"workspace\_restricted\_developer"

"workspace\_user"

#### Workspaces[Rate Limits](https://platform.claude.com/docs/en/api/python/organization/workspaces/rate_limits?version=2023-06-01)

##### [List Workspace Rate Limits](https://platform.claude.com/docs/en/api/python/organization/workspaces/rate_limits/list?version=2023-06-01)

organization.workspaces.rate\_limits.list(workspace\_id, \*\*kwargs) -> SyncPageCursor[[WorkspaceRateLimit](https://platform.claude.com/docs/en/api/python/organization/workspaces/rate_limits?version=2023-06-01)]

GET/v1/organizations/workspaces/{workspace\_id}/rate\_limits

List a workspace's rate limits.

##### [Set Workspace Rate Limits](https://platform.claude.com/docs/en/api/python/organization/workspaces/rate_limits/update?version=2023-06-01)

organization.workspaces.rate\_limits.update(rate\_limit\_id, \*\*kwargs) -> [WorkspaceRateLimit](https://platform.claude.com/docs/en/api/python/organization/workspaces/rate_limits?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/rate\_limits/{rate\_limit\_id}

Set or clear rate-limit overrides for one rate-limit group in a workspace.

#### Workspaces[Members](https://platform.claude.com/docs/en/api/python/organization/workspaces/members?version=2023-06-01)

##### [List Workspace Members](https://platform.claude.com/docs/en/api/python/organization/workspaces/members/list?version=2023-06-01)

organization.workspaces.members.list(workspace\_id, \*\*kwargs) -> SyncPage[[WorkspaceMember](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)]

GET/v1/organizations/workspaces/{workspace\_id}/members

##### [Create Workspace Member](https://platform.claude.com/docs/en/api/python/organization/workspaces/members/add?version=2023-06-01)

organization.workspaces.members.add(workspace\_id, \*\*kwargs) -> [WorkspaceMember](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/members

##### [Get Workspace Member](https://platform.claude.com/docs/en/api/python/organization/workspaces/members/retrieve?version=2023-06-01)

organization.workspaces.members.retrieve(user\_id, \*\*kwargs) -> [WorkspaceMember](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)

GET/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

##### [Update Workspace Member](https://platform.claude.com/docs/en/api/python/organization/workspaces/members/update?version=2023-06-01)

organization.workspaces.members.update(user\_id, \*\*kwargs) -> [WorkspaceMember](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

##### [Delete Workspace Member](https://platform.claude.com/docs/en/api/python/organization/workspaces/members/remove?version=2023-06-01)

organization.workspaces.members.remove(user\_id, \*\*kwargs) -> [MemberRemoveResponse](https://platform.claude.com/docs/en/api/python/organization/workspaces/members?version=2023-06-01)

DELETE/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

#### Workspaces[Service Accounts](https://platform.claude.com/docs/en/api/python/organization/workspaces/service_accounts?version=2023-06-01)

##### [List Service Account Workspace Members](https://platform.claude.com/docs/en/api/python/organization/workspaces/service_accounts/list?version=2023-06-01)

organization.workspaces.service\_accounts.list(workspace\_id, \*\*kwargs) -> SyncPageCursor[[ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/python/organization/service_accounts?version=2023-06-01)]

GET/v1/organizations/workspaces/{workspace\_id}/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Create Service Account Workspace Member](https://platform.claude.com/docs/en/api/python/organization/workspaces/service_accounts/add?version=2023-06-01)

organization.workspaces.service\_accounts.add(workspace\_id, \*\*kwargs) -> [ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/python/organization/service_accounts?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Service Account Workspace Member](https://platform.claude.com/docs/en/api/python/organization/workspaces/service_accounts/retrieve?version=2023-06-01)

organization.workspaces.service\_accounts.retrieve(service\_account\_id, \*\*kwargs) -> [ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/python/organization/service_accounts?version=2023-06-01)

GET/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Service Account Workspace Member](https://platform.claude.com/docs/en/api/python/organization/workspaces/service_accounts/update?version=2023-06-01)

organization.workspaces.service\_accounts.update(service\_account\_id, \*\*kwargs) -> [ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/python/organization/service_accounts?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Delete Service Account Workspace Member](https://platform.claude.com/docs/en/api/python/organization/workspaces/service_accounts/remove?version=2023-06-01)

organization.workspaces.service\_accounts.remove(service\_account\_id, \*\*kwargs) -> [ServiceAccountRemoveResponse](https://platform.claude.com/docs/en/api/python/organization/workspaces/service_accounts?version=2023-06-01)

DELETE/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fpython%2Forganization%2Fworkspaces+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
