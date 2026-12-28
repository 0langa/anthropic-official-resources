# Workspaces

API versionAPI version: 2023-06-01

LanguageLanguage: Java

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/java/organization/workspaces).

##### Endpoints

##### [List Workspaces](https://platform.claude.com/docs/en/api/java/organization/workspaces/list?version=2023-06-01)

WorkspaceListPage organization().workspaces().list(params = WorkspaceListParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/workspaces

##### [Create Workspace](https://platform.claude.com/docs/en/api/java/organization/workspaces/create?version=2023-06-01)

[Workspace](https://platform.claude.com/docs/en/api/java/organization/workspaces?version=2023-06-01) organization().workspaces().create(params, requestOptions = RequestOptions.none())

POST/v1/organizations/workspaces

##### [Get Workspace](https://platform.claude.com/docs/en/api/java/organization/workspaces/retrieve?version=2023-06-01)

[Workspace](https://platform.claude.com/docs/en/api/java/organization/workspaces?version=2023-06-01) organization().workspaces().retrieve(params = WorkspaceRetrieveParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/workspaces/{workspace\_id}

##### [Update Workspace](https://platform.claude.com/docs/en/api/java/organization/workspaces/update?version=2023-06-01)

[Workspace](https://platform.claude.com/docs/en/api/java/organization/workspaces?version=2023-06-01) organization().workspaces().update(params = WorkspaceUpdateParams.none(), requestOptions = RequestOptions.none())

POST/v1/organizations/workspaces/{workspace\_id}

##### [Archive Workspace](https://platform.claude.com/docs/en/api/java/organization/workspaces/archive?version=2023-06-01)

[Workspace](https://platform.claude.com/docs/en/api/java/organization/workspaces?version=2023-06-01) organization().workspaces().archive(params = WorkspaceArchiveParams.none(), requestOptions = RequestOptions.none())

POST/v1/organizations/workspaces/{workspace\_id}/archive

##### Models



enum AllowedInferenceGeo

GLOBAL("global")

US("us")



class DataResidency { allowedInferenceGeos; defaultInferenceGeo; workspaceGeo; }



AllowedInferenceGeos allowedInferenceGeos

Permitted inference geo values. 'unrestricted' means all geos are allowed.

One of the following:



List<[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/java/organization/workspaces?version=2023-06-01)>

One of the following:

GLOBAL("global")

US("us")

JsonValue



DefaultInferenceGeo defaultInferenceGeo

Default inference geo applied when requests omit the parameter.

One of the following:

GLOBAL("global")

US("us")

WorkspaceGeo workspaceGeo

Geographic region for workspace data storage. Immutable after creation.



class DataResidencyCreateConfig { allowedInferenceGeos; defaultInferenceGeo; workspaceGeo; }



Optional<AllowedInferenceGeos> allowedInferenceGeos

Permitted inference geo values. Defaults to 'unrestricted' if omitted, which allows all geos. Use the string 'unrestricted' to allow all geos, or a list of specific geos.

One of the following:



List<[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/java/organization/workspaces?version=2023-06-01)>

One of the following:

GLOBAL("global")

US("us")

JsonValue



Optional<DefaultInferenceGeo> defaultInferenceGeo

Default inference geo applied when requests omit the parameter. Defaults to 'global' if omitted. Must be a member of `allowed_inference_geos` unless `allowed_inference_geos` is `"unrestricted"`.

One of the following:

GLOBAL("global")

US("us")

Optional<WorkspaceGeo> workspaceGeo

Geographic region for workspace data storage. Immutable after creation. Defaults to 'us' if omitted.



class DataResidencyUpdateConfig { allowedInferenceGeos; defaultInferenceGeo; }



Optional<AllowedInferenceGeos> allowedInferenceGeos

Permitted inference geo values. Use 'unrestricted' to allow all geos, or a list of specific geos.

One of the following:



List<[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/java/organization/workspaces?version=2023-06-01)>

One of the following:

GLOBAL("global")

US("us")

JsonValue



Optional<DefaultInferenceGeo> defaultInferenceGeo

Default inference geo applied when requests omit the parameter. Must be a member of `allowed_inference_geos` unless `allowed_inference_geos` is `"unrestricted"`.

One of the following:

GLOBAL("global")

US("us")



enum NoBillingWorkspaceRole

WORKSPACE\_ADMIN("workspace\_admin")

WORKSPACE\_DEVELOPER("workspace\_developer")

WORKSPACE\_RESTRICTED\_DEVELOPER("workspace\_restricted\_developer")

WORKSPACE\_USER("workspace\_user")



class Workspace { type = "workspace"; id; archivedAt; /\* 7 more \*/ }



JsonValue type = "workspace"

Object type.

For Workspaces, this is always `"workspace"`.

String id

ID of the Workspace.



Optional<OffsetDateTime> archivedAt

RFC 3339 datetime string indicating when the Workspace was archived, or `null` if the Workspace is not archived.

formatdate-time

String compartmentId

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

OffsetDateTime createdAt

RFC 3339 datetime string indicating when the Workspace was created.

formatdate-time



[DataResidency](https://platform.claude.com/docs/en/api/java/organization/workspaces?version=2023-06-01) dataResidency

Data residency configuration.



AllowedInferenceGeos allowedInferenceGeos

Permitted inference geo values. 'unrestricted' means all geos are allowed.

One of the following:



List<[AllowedInferenceGeo](https://platform.claude.com/docs/en/api/java/organization/workspaces?version=2023-06-01)>

One of the following:

GLOBAL("global")

US("us")

JsonValue



DefaultInferenceGeo defaultInferenceGeo

Default inference geo applied when requests omit the parameter.

One of the following:

GLOBAL("global")

US("us")

WorkspaceGeo workspaceGeo

Geographic region for workspace data storage. Immutable after creation.

String displayColor

Hex color code representing the Workspace in the Anthropic Console.

Optional<String> externalKeyId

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

String name

Name of the Workspace.

Tags tags

User-defined tags as string key-value pairs. Keys may not begin with `anthropic`.



class WorkspaceMember { type = "workspace\_member"; userId; workspaceId; workspaceRole; }



JsonValue type = "workspace\_member"

Object type.

For Workspace Members, this is always `"workspace_member"`.

String userId

ID of the User.

String workspaceId

ID of the Workspace.



[WorkspaceRole](https://platform.claude.com/docs/en/api/java/organization/workspaces?version=2023-06-01) workspaceRole

Role of the Workspace Member.

One of the following:

WORKSPACE\_ADMIN("workspace\_admin")

WORKSPACE\_BILLING("workspace\_billing")

WORKSPACE\_DEVELOPER("workspace\_developer")

WORKSPACE\_RESTRICTED\_DEVELOPER("workspace\_restricted\_developer")

WORKSPACE\_USER("workspace\_user")



enum WorkspaceRole

WORKSPACE\_ADMIN("workspace\_admin")

WORKSPACE\_BILLING("workspace\_billing")

WORKSPACE\_DEVELOPER("workspace\_developer")

WORKSPACE\_RESTRICTED\_DEVELOPER("workspace\_restricted\_developer")

WORKSPACE\_USER("workspace\_user")

#### Workspaces[Rate Limits](https://platform.claude.com/docs/en/api/java/organization/workspaces/rate_limits?version=2023-06-01)

##### [List Workspace Rate Limits](https://platform.claude.com/docs/en/api/java/organization/workspaces/rate_limits/list?version=2023-06-01)

RateLimitListPage organization().workspaces().rateLimits().list(params = RateLimitListParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/workspaces/{workspace\_id}/rate\_limits

List a workspace's rate limits.

##### [Set Workspace Rate Limits](https://platform.claude.com/docs/en/api/java/organization/workspaces/rate_limits/update?version=2023-06-01)

[WorkspaceRateLimit](https://platform.claude.com/docs/en/api/java/organization/workspaces/rate_limits?version=2023-06-01) organization().workspaces().rateLimits().update(params, requestOptions = RequestOptions.none())

POST/v1/organizations/workspaces/{workspace\_id}/rate\_limits/{rate\_limit\_id}

Set or clear rate-limit overrides for one rate-limit group in a workspace.

#### Workspaces[Members](https://platform.claude.com/docs/en/api/java/organization/workspaces/members?version=2023-06-01)

##### [List Workspace Members](https://platform.claude.com/docs/en/api/java/organization/workspaces/members/list?version=2023-06-01)

MemberListPage organization().workspaces().members().list(params = MemberListParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/workspaces/{workspace\_id}/members

##### [Create Workspace Member](https://platform.claude.com/docs/en/api/java/organization/workspaces/members/add?version=2023-06-01)

[WorkspaceMember](https://platform.claude.com/docs/en/api/java/organization/workspaces?version=2023-06-01) organization().workspaces().members().add(params, requestOptions = RequestOptions.none())

POST/v1/organizations/workspaces/{workspace\_id}/members

##### [Get Workspace Member](https://platform.claude.com/docs/en/api/java/organization/workspaces/members/retrieve?version=2023-06-01)

[WorkspaceMember](https://platform.claude.com/docs/en/api/java/organization/workspaces?version=2023-06-01) organization().workspaces().members().retrieve(params, requestOptions = RequestOptions.none())

GET/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

##### [Update Workspace Member](https://platform.claude.com/docs/en/api/java/organization/workspaces/members/update?version=2023-06-01)

[WorkspaceMember](https://platform.claude.com/docs/en/api/java/organization/workspaces?version=2023-06-01) organization().workspaces().members().update(params, requestOptions = RequestOptions.none())

POST/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

##### [Delete Workspace Member](https://platform.claude.com/docs/en/api/java/organization/workspaces/members/remove?version=2023-06-01)

[MemberRemoveResponse](https://platform.claude.com/docs/en/api/java/organization/workspaces/members?version=2023-06-01) organization().workspaces().members().remove(params, requestOptions = RequestOptions.none())

DELETE/v1/organizations/workspaces/{workspace\_id}/members/{user\_id}

#### Workspaces[Service Accounts](https://platform.claude.com/docs/en/api/java/organization/workspaces/service_accounts?version=2023-06-01)

##### [List Service Account Workspace Members](https://platform.claude.com/docs/en/api/java/organization/workspaces/service_accounts/list?version=2023-06-01)

ServiceAccountListPage organization().workspaces().serviceAccounts().list(params = ServiceAccountListParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/workspaces/{workspace\_id}/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Create Service Account Workspace Member](https://platform.claude.com/docs/en/api/java/organization/workspaces/service_accounts/add?version=2023-06-01)

[ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/java/organization/service_accounts?version=2023-06-01) organization().workspaces().serviceAccounts().add(params, requestOptions = RequestOptions.none())

POST/v1/organizations/workspaces/{workspace\_id}/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Service Account Workspace Member](https://platform.claude.com/docs/en/api/java/organization/workspaces/service_accounts/retrieve?version=2023-06-01)

[ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/java/organization/service_accounts?version=2023-06-01) organization().workspaces().serviceAccounts().retrieve(params, requestOptions = RequestOptions.none())

GET/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Service Account Workspace Member](https://platform.claude.com/docs/en/api/java/organization/workspaces/service_accounts/update?version=2023-06-01)

[ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/java/organization/service_accounts?version=2023-06-01) organization().workspaces().serviceAccounts().update(params, requestOptions = RequestOptions.none())

POST/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Delete Service Account Workspace Member](https://platform.claude.com/docs/en/api/java/organization/workspaces/service_accounts/remove?version=2023-06-01)

[ServiceAccountRemoveResponse](https://platform.claude.com/docs/en/api/java/organization/workspaces/service_accounts?version=2023-06-01) organization().workspaces().serviceAccounts().remove(params, requestOptions = RequestOptions.none())

DELETE/v1/organizations/workspaces/{workspace\_id}/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fjava%2Forganization%2Fworkspaces+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
