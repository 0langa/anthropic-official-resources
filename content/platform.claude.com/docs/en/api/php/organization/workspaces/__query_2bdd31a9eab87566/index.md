# Workspaces

API versionAPI version: 2023-06-01

LanguageLanguage: PHP

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/php/organization/workspaces).

##### Endpoints

##### [List Workspaces](https://platform.claude.com/docs/en/api/php/organization/workspaces/list?version=2023-06-01)

$client->organization->workspaces->list(?string afterID, ?string beforeID, ?bool includeArchived, ?bool includeDefault, ?int limit): Page<[Workspace](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01)>

GET/v1/organizations/workspaces

##### [Create Workspace](https://platform.claude.com/docs/en/api/php/organization/workspaces/create?version=2023-06-01)

$client->organization->workspaces->create(string name, ?[DataResidencyCreateConfig](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01) dataResidency, ?string displayColor, ?string externalKeyID, ?array<string,string> tags): [Workspace](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01)

POST/v1/organizations/workspaces

##### [Get Workspace](https://platform.claude.com/docs/en/api/php/organization/workspaces/retrieve?version=2023-06-01)

$client->organization->workspaces->retrieve(string workspaceID): [Workspace](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01)

GET/v1/organizations/workspaces/{workspace\_id}

##### [Update Workspace](https://platform.claude.com/docs/en/api/php/organization/workspaces/update?version=2023-06-01)

$client->organization->workspaces->update(string workspaceID, ?[DataResidencyUpdateConfig](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01) dataResidency, ?string displayColor, ?string externalKeyID, ?string name, ?array<string,string> tags): [Workspace](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}

##### [Archive Workspace](https://platform.claude.com/docs/en/api/php/organization/workspaces/archive?version=2023-06-01)

$client->organization->workspaces->archive(string workspaceID): [Workspace](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/archive

##### Models



enum [AllowedInferenceGeo](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01)

One of the following:

"global"

"us"



class [DataResidency](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01) { $allowedInferenceGeos; $defaultInferenceGeo; $workspaceGeo; }

AllowedInferenceGeos allowedInferenceGeos

Permitted inference geo values. 'unrestricted' means all geos are allowed.

DefaultInferenceGeo defaultInferenceGeo

Default inference geo applied when requests omit the parameter.

WorkspaceGeo workspaceGeo

Geographic region for workspace data storage. Immutable after creation.



class [DataResidencyCreateConfig](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01) { $allowedInferenceGeos; $defaultInferenceGeo; $workspaceGeo; }

?AllowedInferenceGeos allowedInferenceGeos

Permitted inference geo values. Defaults to 'unrestricted' if omitted, which allows all geos. Use the string 'unrestricted' to allow all geos, or a list of specific geos.

?DefaultInferenceGeo defaultInferenceGeo

Default inference geo applied when requests omit the parameter. Defaults to 'global' if omitted. Must be a member of `allowed_inference_geos` unless `allowed_inference_geos` is `"unrestricted"`.

?WorkspaceGeo workspaceGeo

Geographic region for workspace data storage. Immutable after creation. Defaults to 'us' if omitted.



class [DataResidencyUpdateConfig](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01) { $allowedInferenceGeos; $defaultInferenceGeo; }

?AllowedInferenceGeos allowedInferenceGeos

Permitted inference geo values. Use 'unrestricted' to allow all geos, or a list of specific geos.

?DefaultInferenceGeo defaultInferenceGeo

Default inference geo applied when requests omit the parameter. Must be a member of `allowed_inference_geos` unless `allowed_inference_geos` is `"unrestricted"`.



enum [NoBillingWorkspaceRole](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01)

One of the following:

"workspace\_admin"

"workspace\_developer"

"workspace\_restricted\_developer"

"workspace\_user"



class [Workspace](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01) { $type = 'workspace'; $id; $archivedAt; /\* 7 more \*/ }



"workspace" type

Object type.

For Workspaces, this is always `"workspace"`.

string id

ID of the Workspace.

?\Datetime archivedAt

RFC 3339 datetime string indicating when the Workspace was archived, or `null` if the Workspace is not archived.

string compartmentID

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

\Datetime createdAt

RFC 3339 datetime string indicating when the Workspace was created.

[DataResidency](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01) dataResidency

Data residency configuration.

string displayColor

Hex color code representing the Workspace in the Anthropic Console.

?string externalKeyID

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

string name

Name of the Workspace.

array<string,string> tags

User-defined tags as string key-value pairs. Keys may not begin with `anthropic`.



class [WorkspaceMember](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01) { $type = 'workspace\_member'; $userID; $workspaceID; $workspaceRole; }



"workspace\_member" type

Object type.

For Workspace Members, this is always `"workspace_member"`.

string userID

ID of the User.

string workspaceID

ID of the Workspace.

[WorkspaceRole](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01) workspaceRole

Role of the Workspace Member.



enum [WorkspaceRole](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01)

One of the following:

"workspace\_admin"

"workspace\_billing"

"workspace\_developer"

"workspace\_restricted\_developer"

"workspace\_user"

#### Workspaces[Rate Limits](https://platform.claude.com/docs/en/api/php/organization/workspaces/rate_limits?version=2023-06-01)

##### [List Workspace Rate Limits](https://platform.claude.com/docs/en/api/php/organization/workspaces/rate_limits/list?version=2023-06-01)

$client->organization->workspaces->rateLimits->list(string workspaceID, ?[GroupType](https://platform.claude.com/docs/en/api/php/organization/workspaces/rate_limits/list?version=2023-06-01) groupType, ?bool includeInherited, ?int limit, ?string page): PageCursor<[WorkspaceRateLimit](https://platform.claude.com/docs/en/api/php/organization/workspaces/rate_limits?version=2023-06-01)>

GET/v1/organizations/workspaces/{workspace\_id}/rate\_limits

List a workspace's rate limits.

##### [Set Workspace Rate Limits](https://platform.claude.com/docs/en/api/php/organization/workspaces/rate_limits/update?version=2023-06-01)

$client->organization->workspaces->rateLimits->update(string rateLimitID, string workspaceID, list<[WorkspaceRateLimitUpdateValue](https://platform.claude.com/docs/en/api/php/organization/workspaces/rate_limits?version=2023-06-01)> limits): [WorkspaceRateLimit](https://platform.claude.com/docs/en/api/php/organization/workspaces/rate_limits?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/rate\_limits/{rate\_limit\_id}

Set or clear rate-limit overrides for one rate-limit group in a workspace.

#### Workspaces[Members](https://platform.claude.com/docs/en/api/php/organization/workspaces/members?version=2023-06-01)

##### [List Workspace Members](https://platform.claude.com/docs/en/api/php/organization/workspaces/members/list?version=2023-06-01)

$client->organization->workspaces->members->list(string workspaceID, ?string afterID, ?string beforeID, ?int limit): Page<[WorkspaceMember](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01)>

GET/v1/organizations/workspaces/{workspace\_id}/members

##### [Create Workspace Member](https://platform.claude.com/docs/en/api/php/organization/workspaces/members/add?version=2023-06-01)

$client->organization->workspaces->members->add(string workspaceID, string userID, [NoBillingWorkspaceRole](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01) workspaceRole): [WorkspaceMember](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/members

##### [Get Workspace Member](https://platform.claude.com/docs/en/api/php/organization/workspaces/members/retrieve?version=2023-06-01)

$client->organization->workspaces->members->retrieve(string userID, string workspaceID): [WorkspaceMember](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01)

GET/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

##### [Update Workspace Member](https://platform.claude.com/docs/en/api/php/organization/workspaces/members/update?version=2023-06-01)

$client->organization->workspaces->members->update(string userID, string workspaceID, [WorkspaceRole](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01) workspaceRole): [WorkspaceMember](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

##### [Delete Workspace Member](https://platform.claude.com/docs/en/api/php/organization/workspaces/members/remove?version=2023-06-01)

$client->organization->workspaces->members->remove(string userID, string workspaceID): [MemberRemoveResponse](https://platform.claude.com/docs/en/api/php/organization/workspaces/members?version=2023-06-01)

DELETE/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

#### Workspaces[Service Accounts](https://platform.claude.com/docs/en/api/php/organization/workspaces/service_accounts?version=2023-06-01)

##### [List Service Account Workspace Members](https://platform.claude.com/docs/en/api/php/organization/workspaces/service_accounts/list?version=2023-06-01)

$client->organization->workspaces->serviceAccounts->list(string workspaceID, ?int limit, ?string page): PageCursor<[ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/php/organization/service_accounts?version=2023-06-01)>

GET/v1/organizations/workspaces/{workspace\_id}/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Create Service Account Workspace Member](https://platform.claude.com/docs/en/api/php/organization/workspaces/service_accounts/add?version=2023-06-01)

$client->organization->workspaces->serviceAccounts->add(string workspaceID, string serviceAccountID, [NoBillingWorkspaceRole](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01) workspaceRole): [ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/php/organization/service_accounts?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Service Account Workspace Member](https://platform.claude.com/docs/en/api/php/organization/workspaces/service_accounts/retrieve?version=2023-06-01)

$client->organization->workspaces->serviceAccounts->retrieve(string serviceAccountID, string workspaceID): [ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/php/organization/service_accounts?version=2023-06-01)

GET/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Service Account Workspace Member](https://platform.claude.com/docs/en/api/php/organization/workspaces/service_accounts/update?version=2023-06-01)

$client->organization->workspaces->serviceAccounts->update(string serviceAccountID, string workspaceID, [NoBillingWorkspaceRole](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01) workspaceRole): [ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/php/organization/service_accounts?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Delete Service Account Workspace Member](https://platform.claude.com/docs/en/api/php/organization/workspaces/service_accounts/remove?version=2023-06-01)

$client->organization->workspaces->serviceAccounts->remove(string serviceAccountID, string workspaceID): [ServiceAccountRemoveResponse](https://platform.claude.com/docs/en/api/php/organization/workspaces/service_accounts?version=2023-06-01)

DELETE/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fphp%2Forganization%2Fworkspaces+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
