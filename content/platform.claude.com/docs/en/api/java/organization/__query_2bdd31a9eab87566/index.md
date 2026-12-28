# Organization

API versionAPI version: 2023-06-01

LanguageLanguage: Java

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/java/organization).

##### Endpoints

##### [Get Current Organization](https://platform.claude.com/docs/en/api/java/organization/retrieve?version=2023-06-01)

[OrganizationInfo](https://platform.claude.com/docs/en/api/java/organization?version=2023-06-01) organization().retrieve(params = OrganizationRetrieveParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/me

Retrieve information about the organization associated with the authenticated API key.

##### Models



class OrganizationInfo { type = "organization"; id; name; }



JsonValue type = "organization"

Object type.

For Organizations, this is always `"organization"`.



String id

ID of the Organization.

formatuuid

String name

Name of the Organization.



enum OrganizationRole

ADMIN("admin")

BILLING("billing")

CLAUDE\_CODE\_USER("claude\_code\_user")

DEVELOPER("developer")

MANAGED("managed")

MEMBERSHIP\_ADMIN("membership\_admin")

OWNER("owner")

PRIMARY\_OWNER("primary\_owner")

USER("user")

#### Organization[API Keys](https://platform.claude.com/docs/en/api/java/organization/api_keys?version=2023-06-01)

##### [List API Keys](https://platform.claude.com/docs/en/api/java/organization/api_keys/list?version=2023-06-01)

ApiKeyListPage organization().apiKeys().list(params = ApiKeyListParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/api\_keys

##### [Retrieve API Key (Admin API)](https://platform.claude.com/docs/en/api/java/organization/api_keys/retrieve?version=2023-06-01)

[ApiKey](https://platform.claude.com/docs/en/api/java/organization/api_keys?version=2023-06-01) organization().apiKeys().retrieve(params = ApiKeyRetrieveParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/api\_keys/{api\_key\_id}

Retrieve information about a single API key in your organization, looked up by its ID. This Admin API endpoint requires an Admin API key, is intended for programmatic key management, and never returns the key's secret value. To view or create your own API keys, go to [API keys](https://platform.claude.com/keys/api-keys) in the Claude Console.

##### [Update API Key](https://platform.claude.com/docs/en/api/java/organization/api_keys/update?version=2023-06-01)

[ApiKey](https://platform.claude.com/docs/en/api/java/organization/api_keys?version=2023-06-01) organization().apiKeys().update(params = ApiKeyUpdateParams.none(), requestOptions = RequestOptions.none())

POST/v1/organizations/api\_keys/{api\_key\_id}

#### Organization[External Keys](https://platform.claude.com/docs/en/api/java/organization/external_keys?version=2023-06-01)

##### [Create External Key](https://platform.claude.com/docs/en/api/java/organization/external_keys/create?version=2023-06-01)

[ExternalKey](https://platform.claude.com/docs/en/api/java/organization/external_keys?version=2023-06-01) organization().externalKeys().create(params, requestOptions = RequestOptions.none())

POST/v1/organizations/external\_keys

Create an external key config owned by the caller's organization.

##### [List External Keys](https://platform.claude.com/docs/en/api/java/organization/external_keys/list?version=2023-06-01)

ExternalKeyListPage organization().externalKeys().list(params = ExternalKeyListParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/external\_keys

List external key configs in the caller's organization.

##### [Get External Key](https://platform.claude.com/docs/en/api/java/organization/external_keys/retrieve?version=2023-06-01)

[ExternalKey](https://platform.claude.com/docs/en/api/java/organization/external_keys?version=2023-06-01) organization().externalKeys().retrieve(params = ExternalKeyRetrieveParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/external\_keys/{external\_key\_id}

Retrieve a single external key config in the caller's organization by ID.

##### [Update External Key](https://platform.claude.com/docs/en/api/java/organization/external_keys/update?version=2023-06-01)

[ExternalKey](https://platform.claude.com/docs/en/api/java/organization/external_keys?version=2023-06-01) organization().externalKeys().update(params = ExternalKeyUpdateParams.none(), requestOptions = RequestOptions.none())

POST/v1/organizations/external\_keys/{external\_key\_id}

Partially update an external key config. Omitted fields are left unchanged.

##### [Delete External Key](https://platform.claude.com/docs/en/api/java/organization/external_keys/delete?version=2023-06-01)

[ExternalKeyDeleteResponse](https://platform.claude.com/docs/en/api/java/organization/external_keys?version=2023-06-01) organization().externalKeys().delete(params = ExternalKeyDeleteParams.none(), requestOptions = RequestOptions.none())

DELETE/v1/organizations/external\_keys/{external\_key\_id}

Delete an external key config.

##### [Validate External Key](https://platform.claude.com/docs/en/api/java/organization/external_keys/validate?version=2023-06-01)

[ExternalKeyValidateResponse](https://platform.claude.com/docs/en/api/java/organization/external_keys?version=2023-06-01) organization().externalKeys().validate(params = ExternalKeyValidateParams.none(), requestOptions = RequestOptions.none())

POST/v1/organizations/external\_keys/{external\_key\_id}/validate

Validate an external key config against the customer's KMS.

#### OrganizationFederation[Issuers](https://platform.claude.com/docs/en/api/java/organization/federation/issuers?version=2023-06-01)

##### [Create Federation Issuer](https://platform.claude.com/docs/en/api/java/organization/federation/issuers/create?version=2023-06-01)

[FederationIssuer](https://platform.claude.com/docs/en/api/java/organization/federation/issuers?version=2023-06-01) organization().federation().issuers().create(params, requestOptions = RequestOptions.none())

POST/v1/organizations/federation\_issuers

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Issuers](https://platform.claude.com/docs/en/api/java/organization/federation/issuers/list?version=2023-06-01)

IssuerListPage organization().federation().issuers().list(params = IssuerListParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/federation\_issuers

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Federation Issuer](https://platform.claude.com/docs/en/api/java/organization/federation/issuers/retrieve?version=2023-06-01)

[FederationIssuer](https://platform.claude.com/docs/en/api/java/organization/federation/issuers?version=2023-06-01) organization().federation().issuers().retrieve(params = IssuerRetrieveParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/federation\_issuers/{federation\_issuer\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Federation Issuer](https://platform.claude.com/docs/en/api/java/organization/federation/issuers/update?version=2023-06-01)

[FederationIssuer](https://platform.claude.com/docs/en/api/java/organization/federation/issuers?version=2023-06-01) organization().federation().issuers().update(params = IssuerUpdateParams.none(), requestOptions = RequestOptions.none())

POST/v1/organizations/federation\_issuers/{federation\_issuer\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Federation Issuer](https://platform.claude.com/docs/en/api/java/organization/federation/issuers/archive?version=2023-06-01)

[FederationIssuer](https://platform.claude.com/docs/en/api/java/organization/federation/issuers?version=2023-06-01) organization().federation().issuers().archive(params = IssuerArchiveParams.none(), requestOptions = RequestOptions.none())

POST/v1/organizations/federation\_issuers/{federation\_issuer\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### OrganizationFederation[Rules](https://platform.claude.com/docs/en/api/java/organization/federation/rules?version=2023-06-01)

##### [Create Federation Rule](https://platform.claude.com/docs/en/api/java/organization/federation/rules/create?version=2023-06-01)

[FederationRule](https://platform.claude.com/docs/en/api/java/organization/federation/rules?version=2023-06-01) organization().federation().rules().create(params, requestOptions = RequestOptions.none())

POST/v1/organizations/federation\_rules

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Rules](https://platform.claude.com/docs/en/api/java/organization/federation/rules/list?version=2023-06-01)

RuleListPage organization().federation().rules().list(params = RuleListParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/federation\_rules

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Federation Rule](https://platform.claude.com/docs/en/api/java/organization/federation/rules/retrieve?version=2023-06-01)

[FederationRule](https://platform.claude.com/docs/en/api/java/organization/federation/rules?version=2023-06-01) organization().federation().rules().retrieve(params = RuleRetrieveParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/federation\_rules/{federation\_rule\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Federation Rule](https://platform.claude.com/docs/en/api/java/organization/federation/rules/update?version=2023-06-01)

[FederationRule](https://platform.claude.com/docs/en/api/java/organization/federation/rules?version=2023-06-01) organization().federation().rules().update(params = RuleUpdateParams.none(), requestOptions = RequestOptions.none())

POST/v1/organizations/federation\_rules/{federation\_rule\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Federation Rule](https://platform.claude.com/docs/en/api/java/organization/federation/rules/archive?version=2023-06-01)

[FederationRule](https://platform.claude.com/docs/en/api/java/organization/federation/rules?version=2023-06-01) organization().federation().rules().archive(params = RuleArchiveParams.none(), requestOptions = RequestOptions.none())

POST/v1/organizations/federation\_rules/{federation\_rule\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### OrganizationFederationRules[Workspaces](https://platform.claude.com/docs/en/api/java/organization/federation/rules/workspaces?version=2023-06-01)

##### [Add Federation Rule Workspace](https://platform.claude.com/docs/en/api/java/organization/federation/rules/workspaces/add?version=2023-06-01)

[FederationRuleWorkspace](https://platform.claude.com/docs/en/api/java/organization/federation/rules?version=2023-06-01) organization().federation().rules().workspaces().add(params, requestOptions = RequestOptions.none())

POST/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Rule Workspaces](https://platform.claude.com/docs/en/api/java/organization/federation/rules/workspaces/list?version=2023-06-01)

WorkspaceListPage organization().federation().rules().workspaces().list(params = WorkspaceListParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Remove Federation Rule Workspace](https://platform.claude.com/docs/en/api/java/organization/federation/rules/workspaces/remove?version=2023-06-01)

[WorkspaceRemoveResponse](https://platform.claude.com/docs/en/api/java/organization/federation/rules/workspaces?version=2023-06-01) organization().federation().rules().workspaces().remove(params, requestOptions = RequestOptions.none())

DELETE/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces/{workspace\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### Organization[Invites](https://platform.claude.com/docs/en/api/java/organization/invites?version=2023-06-01)

##### [Create Invite](https://platform.claude.com/docs/en/api/java/organization/invites/create?version=2023-06-01)

[OrganizationInvite](https://platform.claude.com/docs/en/api/java/organization/invites?version=2023-06-01) organization().invites().create(params, requestOptions = RequestOptions.none())

POST/v1/organizations/invites

Invite a user to join the organization by email.

##### [List Invites](https://platform.claude.com/docs/en/api/java/organization/invites/list?version=2023-06-01)

InviteListPage organization().invites().list(params = InviteListParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/invites

List the organization's invites.

##### [Get Invite](https://platform.claude.com/docs/en/api/java/organization/invites/retrieve?version=2023-06-01)

[OrganizationInvite](https://platform.claude.com/docs/en/api/java/organization/invites?version=2023-06-01) organization().invites().retrieve(params = InviteRetrieveParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/invites/{invite\_id}

Retrieve an invite by ID.

##### [Delete Invite](https://platform.claude.com/docs/en/api/java/organization/invites/delete?version=2023-06-01)

[InviteDeleteResponse](https://platform.claude.com/docs/en/api/java/organization/invites?version=2023-06-01) organization().invites().delete(params = InviteDeleteParams.none(), requestOptions = RequestOptions.none())

DELETE/v1/organizations/invites/{invite\_id}

Delete a pending invite.

#### Organization[Service Accounts](https://platform.claude.com/docs/en/api/java/organization/service_accounts?version=2023-06-01)

##### [Create Service Account](https://platform.claude.com/docs/en/api/java/organization/service_accounts/create?version=2023-06-01)

[ServiceAccount](https://platform.claude.com/docs/en/api/java/organization/service_accounts?version=2023-06-01) organization().serviceAccounts().create(params, requestOptions = RequestOptions.none())

POST/v1/organizations/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Service Accounts](https://platform.claude.com/docs/en/api/java/organization/service_accounts/list?version=2023-06-01)

ServiceAccountListPage organization().serviceAccounts().list(params = ServiceAccountListParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Service Account](https://platform.claude.com/docs/en/api/java/organization/service_accounts/retrieve?version=2023-06-01)

[ServiceAccount](https://platform.claude.com/docs/en/api/java/organization/service_accounts?version=2023-06-01) organization().serviceAccounts().retrieve(params = ServiceAccountRetrieveParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Service Account](https://platform.claude.com/docs/en/api/java/organization/service_accounts/update?version=2023-06-01)

[ServiceAccount](https://platform.claude.com/docs/en/api/java/organization/service_accounts?version=2023-06-01) organization().serviceAccounts().update(params = ServiceAccountUpdateParams.none(), requestOptions = RequestOptions.none())

POST/v1/organizations/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Service Account](https://platform.claude.com/docs/en/api/java/organization/service_accounts/archive?version=2023-06-01)

[ServiceAccount](https://platform.claude.com/docs/en/api/java/organization/service_accounts?version=2023-06-01) organization().serviceAccounts().archive(params = ServiceAccountArchiveParams.none(), requestOptions = RequestOptions.none())

POST/v1/organizations/service\_accounts/{service\_account\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### OrganizationService Accounts[Workspaces](https://platform.claude.com/docs/en/api/java/organization/service_accounts/workspaces?version=2023-06-01)

##### [Add Workspace To Service Account](https://platform.claude.com/docs/en/api/java/organization/service_accounts/workspaces/add?version=2023-06-01)

[ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/java/organization/service_accounts?version=2023-06-01) organization().serviceAccounts().workspaces().add(params, requestOptions = RequestOptions.none())

POST/v1/organizations/service\_accounts/{service\_account\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Workspaces For Service Account](https://platform.claude.com/docs/en/api/java/organization/service_accounts/workspaces/list?version=2023-06-01)

WorkspaceListPage organization().serviceAccounts().workspaces().list(params = WorkspaceListParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/service\_accounts/{service\_account\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Remove Workspace From Service Account](https://platform.claude.com/docs/en/api/java/organization/service_accounts/workspaces/remove?version=2023-06-01)

[WorkspaceRemoveResponse](https://platform.claude.com/docs/en/api/java/organization/service_accounts/workspaces?version=2023-06-01) organization().serviceAccounts().workspaces().remove(params, requestOptions = RequestOptions.none())

DELETE/v1/organizations/service\_accounts/{service\_account\_id}/workspaces/{workspace\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### Organization[Users](https://platform.claude.com/docs/en/api/java/organization/users?version=2023-06-01)

##### [List Users](https://platform.claude.com/docs/en/api/java/organization/users/list?version=2023-06-01)

UserListPage organization().users().list(params = UserListParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/users

List the organization's members.

##### [Get User](https://platform.claude.com/docs/en/api/java/organization/users/retrieve?version=2023-06-01)

[OrganizationUser](https://platform.claude.com/docs/en/api/java/organization/users?version=2023-06-01) organization().users().retrieve(params = UserRetrieveParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/users/{user\_id}

Retrieve a member of the organization by user ID.

##### [Update User](https://platform.claude.com/docs/en/api/java/organization/users/update?version=2023-06-01)

[OrganizationUser](https://platform.claude.com/docs/en/api/java/organization/users?version=2023-06-01) organization().users().update(params, requestOptions = RequestOptions.none())

POST/v1/organizations/users/{user\_id}

Update a member's organization role.

##### [Remove User](https://platform.claude.com/docs/en/api/java/organization/users/remove?version=2023-06-01)

[UserRemoveResponse](https://platform.claude.com/docs/en/api/java/organization/users?version=2023-06-01) organization().users().remove(params = UserRemoveParams.none(), requestOptions = RequestOptions.none())

DELETE/v1/organizations/users/{user\_id}

Remove a member from the organization.

#### Organization[Workspaces](https://platform.claude.com/docs/en/api/java/organization/workspaces?version=2023-06-01)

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

#### OrganizationWorkspaces[Rate Limits](https://platform.claude.com/docs/en/api/java/organization/workspaces/rate_limits?version=2023-06-01)

##### [List Workspace Rate Limits](https://platform.claude.com/docs/en/api/java/organization/workspaces/rate_limits/list?version=2023-06-01)

RateLimitListPage organization().workspaces().rateLimits().list(params = RateLimitListParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/workspaces/{workspace\_id}/rate\_limits

List a workspace's rate limits.

##### [Set Workspace Rate Limits](https://platform.claude.com/docs/en/api/java/organization/workspaces/rate_limits/update?version=2023-06-01)

[WorkspaceRateLimit](https://platform.claude.com/docs/en/api/java/organization/workspaces/rate_limits?version=2023-06-01) organization().workspaces().rateLimits().update(params, requestOptions = RequestOptions.none())

POST/v1/organizations/workspaces/{workspace\_id}/rate\_limits/{rate\_limit\_id}

Set or clear rate-limit overrides for one rate-limit group in a workspace.

#### OrganizationWorkspaces[Members](https://platform.claude.com/docs/en/api/java/organization/workspaces/members?version=2023-06-01)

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

#### OrganizationWorkspaces[Service Accounts](https://platform.claude.com/docs/en/api/java/organization/workspaces/service_accounts?version=2023-06-01)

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

#### Organization[Rate Limits](https://platform.claude.com/docs/en/api/java/organization/rate_limits?version=2023-06-01)

##### [List Organization Rate Limits](https://platform.claude.com/docs/en/api/java/organization/rate_limits/list?version=2023-06-01)

RateLimitListPage organization().rateLimits().list(params = RateLimitListParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/rate\_limits

List Messages API rate limits for your organization.

#### Organization[Compliance Settings](https://platform.claude.com/docs/en/api/java/organization/compliance_settings?version=2023-06-01)

##### [Get Compliance Settings](https://platform.claude.com/docs/en/api/java/organization/compliance_settings/retrieve?version=2023-06-01)

[OrganizationComplianceSettings](https://platform.claude.com/docs/en/api/java/organization/compliance_settings?version=2023-06-01) organization().complianceSettings().retrieve(params = ComplianceSettingRetrieveParams.none(), requestOptions = RequestOptions.none())

GET/v1/organizations/compliance\_settings

Retrieve your organization's Compliance Settings.

##### [Update Compliance Settings](https://platform.claude.com/docs/en/api/java/organization/compliance_settings/update?version=2023-06-01)

[OrganizationComplianceSettings](https://platform.claude.com/docs/en/api/java/organization/compliance_settings?version=2023-06-01) organization().complianceSettings().update(params, requestOptions = RequestOptions.none())

POST/v1/organizations/compliance\_settings

Update your organization's Compliance Settings.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fjava%2Forganization+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
