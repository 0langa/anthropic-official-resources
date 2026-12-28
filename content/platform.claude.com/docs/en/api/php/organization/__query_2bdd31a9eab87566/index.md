# Organization

API versionAPI version: 2023-06-01

LanguageLanguage: PHP

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/php/organization).

##### Endpoints

##### [Get Current Organization](https://platform.claude.com/docs/en/api/php/organization/retrieve?version=2023-06-01)

$client->organization->retrieve(): [OrganizationInfo](https://platform.claude.com/docs/en/api/php/organization?version=2023-06-01)

GET/v1/organizations/me

Retrieve information about the organization associated with the authenticated API key.

##### Models



class [OrganizationInfo](https://platform.claude.com/docs/en/api/php/organization?version=2023-06-01) { $type = 'organization'; $id; $name; }



"organization" type

Object type.

For Organizations, this is always `"organization"`.

string id

ID of the Organization.

string name

Name of the Organization.



enum [OrganizationRole](https://platform.claude.com/docs/en/api/php/organization?version=2023-06-01)

One of the following:

"admin"

"billing"

"claude\_code\_user"

"developer"

"managed"

"membership\_admin"

"owner"

"primary\_owner"

"user"

#### Organization[API Keys](https://platform.claude.com/docs/en/api/php/organization/api_keys?version=2023-06-01)

##### [List API Keys](https://platform.claude.com/docs/en/api/php/organization/api_keys/list?version=2023-06-01)

$client->organization->apiKeys->list(?string afterID, ?string beforeID, ?string createdByUserID, ?int limit, ?[Status](https://platform.claude.com/docs/en/api/php/organization/api_keys/list?version=2023-06-01) status, ?string workspaceID): Page<[APIKey](https://platform.claude.com/docs/en/api/php/organization/api_keys?version=2023-06-01)>

GET/v1/organizations/api\_keys

##### [Retrieve API Key (Admin API)](https://platform.claude.com/docs/en/api/php/organization/api_keys/retrieve?version=2023-06-01)

$client->organization->apiKeys->retrieve(string apiKeyID): [APIKey](https://platform.claude.com/docs/en/api/php/organization/api_keys?version=2023-06-01)

GET/v1/organizations/api\_keys/{api\_key\_id}

Retrieve information about a single API key in your organization, looked up by its ID. This Admin API endpoint requires an Admin API key, is intended for programmatic key management, and never returns the key's secret value. To view or create your own API keys, go to [API keys](https://platform.claude.com/keys/api-keys) in the Claude Console.

##### [Update API Key](https://platform.claude.com/docs/en/api/php/organization/api_keys/update?version=2023-06-01)

$client->organization->apiKeys->update(string apiKeyID, ?string name, ?[Status](https://platform.claude.com/docs/en/api/php/organization/api_keys/update?version=2023-06-01) status): [APIKey](https://platform.claude.com/docs/en/api/php/organization/api_keys?version=2023-06-01)

POST/v1/organizations/api\_keys/{api\_key\_id}

#### Organization[External Keys](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01)

##### [Create External Key](https://platform.claude.com/docs/en/api/php/organization/external_keys/create?version=2023-06-01)

$client->organization->externalKeys->create([ProviderConfig](https://platform.claude.com/docs/en/api/php/organization/external_keys/create?version=2023-06-01) providerConfig, ?string displayName, ?[Geo](https://platform.claude.com/docs/en/api/php/organization/external_keys/create?version=2023-06-01) geo): [ExternalKey](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01)

POST/v1/organizations/external\_keys

Create an external key config owned by the caller's organization.

##### [List External Keys](https://platform.claude.com/docs/en/api/php/organization/external_keys/list?version=2023-06-01)

$client->organization->externalKeys->list(?int limit, ?string page): PageCursor<[ExternalKey](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01)>

GET/v1/organizations/external\_keys

List external key configs in the caller's organization.

##### [Get External Key](https://platform.claude.com/docs/en/api/php/organization/external_keys/retrieve?version=2023-06-01)

$client->organization->externalKeys->retrieve(string externalKeyID): [ExternalKey](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01)

GET/v1/organizations/external\_keys/{external\_key\_id}

Retrieve a single external key config in the caller's organization by ID.

##### [Update External Key](https://platform.claude.com/docs/en/api/php/organization/external_keys/update?version=2023-06-01)

$client->organization->externalKeys->update(string externalKeyID, ?string displayName, ?[Geo](https://platform.claude.com/docs/en/api/php/organization/external_keys/update?version=2023-06-01) geo, ?[ProviderConfig](https://platform.claude.com/docs/en/api/php/organization/external_keys/update?version=2023-06-01) providerConfig): [ExternalKey](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01)

POST/v1/organizations/external\_keys/{external\_key\_id}

Partially update an external key config. Omitted fields are left unchanged.

##### [Delete External Key](https://platform.claude.com/docs/en/api/php/organization/external_keys/delete?version=2023-06-01)

$client->organization->externalKeys->delete(string externalKeyID): [ExternalKeyDeleteResponse](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01)

DELETE/v1/organizations/external\_keys/{external\_key\_id}

Delete an external key config.

##### [Validate External Key](https://platform.claude.com/docs/en/api/php/organization/external_keys/validate?version=2023-06-01)

$client->organization->externalKeys->validate(string externalKeyID): [ExternalKeyValidateResponse](https://platform.claude.com/docs/en/api/php/organization/external_keys?version=2023-06-01)

POST/v1/organizations/external\_keys/{external\_key\_id}/validate

Validate an external key config against the customer's KMS.

#### OrganizationFederation[Issuers](https://platform.claude.com/docs/en/api/php/organization/federation/issuers?version=2023-06-01)

##### [Create Federation Issuer](https://platform.claude.com/docs/en/api/php/organization/federation/issuers/create?version=2023-06-01)

$client->organization->federation->issuers->create(string issuerURL, string name, ?bool checkJTI, ?[JWKS](https://platform.claude.com/docs/en/api/php/organization/federation/issuers/create?version=2023-06-01) jwks, ?int maxJWTLifetimeSeconds): [FederationIssuer](https://platform.claude.com/docs/en/api/php/organization/federation/issuers?version=2023-06-01)

POST/v1/organizations/federation\_issuers

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Issuers](https://platform.claude.com/docs/en/api/php/organization/federation/issuers/list?version=2023-06-01)

$client->organization->federation->issuers->list(?bool includeArchived, ?int limit, ?string page): PageCursor<[FederationIssuer](https://platform.claude.com/docs/en/api/php/organization/federation/issuers?version=2023-06-01)>

GET/v1/organizations/federation\_issuers

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Federation Issuer](https://platform.claude.com/docs/en/api/php/organization/federation/issuers/retrieve?version=2023-06-01)

$client->organization->federation->issuers->retrieve(string federationIssuerID): [FederationIssuer](https://platform.claude.com/docs/en/api/php/organization/federation/issuers?version=2023-06-01)

GET/v1/organizations/federation\_issuers/{federation\_issuer\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Federation Issuer](https://platform.claude.com/docs/en/api/php/organization/federation/issuers/update?version=2023-06-01)

$client->organization->federation->issuers->update(string federationIssuerID, ?bool checkJTI, ?string issuerURL, ?[JWKS](https://platform.claude.com/docs/en/api/php/organization/federation/issuers/update?version=2023-06-01) jwks, ?bool jwksPollingDisabled, ?int maxJWTLifetimeSeconds, ?string name): [FederationIssuer](https://platform.claude.com/docs/en/api/php/organization/federation/issuers?version=2023-06-01)

POST/v1/organizations/federation\_issuers/{federation\_issuer\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Federation Issuer](https://platform.claude.com/docs/en/api/php/organization/federation/issuers/archive?version=2023-06-01)

$client->organization->federation->issuers->archive(string federationIssuerID): [FederationIssuer](https://platform.claude.com/docs/en/api/php/organization/federation/issuers?version=2023-06-01)

POST/v1/organizations/federation\_issuers/{federation\_issuer\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### OrganizationFederation[Rules](https://platform.claude.com/docs/en/api/php/organization/federation/rules?version=2023-06-01)

##### [Create Federation Rule](https://platform.claude.com/docs/en/api/php/organization/federation/rules/create?version=2023-06-01)

$client->organization->federation->rules->create(string issuerID, [FederationRuleMatch](https://platform.claude.com/docs/en/api/php/organization/federation/rules?version=2023-06-01) match, string name, string oauthScope, [ServiceAccountTarget](https://platform.claude.com/docs/en/api/php/organization/federation/rules?version=2023-06-01) target, ?bool appliesToAllWorkspaces, ?string description, ?int tokenLifetimeSeconds, ?string workspaceID): [FederationRule](https://platform.claude.com/docs/en/api/php/organization/federation/rules?version=2023-06-01)

POST/v1/organizations/federation\_rules

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Rules](https://platform.claude.com/docs/en/api/php/organization/federation/rules/list?version=2023-06-01)

$client->organization->federation->rules->list(?bool includeArchived, ?string issuerID, ?int limit, ?string page): PageCursor<[FederationRule](https://platform.claude.com/docs/en/api/php/organization/federation/rules?version=2023-06-01)>

GET/v1/organizations/federation\_rules

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Federation Rule](https://platform.claude.com/docs/en/api/php/organization/federation/rules/retrieve?version=2023-06-01)

$client->organization->federation->rules->retrieve(string federationRuleID): [FederationRule](https://platform.claude.com/docs/en/api/php/organization/federation/rules?version=2023-06-01)

GET/v1/organizations/federation\_rules/{federation\_rule\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Federation Rule](https://platform.claude.com/docs/en/api/php/organization/federation/rules/update?version=2023-06-01)

$client->organization->federation->rules->update(string federationRuleID, ?bool appliesToAllWorkspaces, ?string description, ?[FederationRuleMatch](https://platform.claude.com/docs/en/api/php/organization/federation/rules?version=2023-06-01) match, ?string name, ?string oauthScope, ?[ServiceAccountTarget](https://platform.claude.com/docs/en/api/php/organization/federation/rules?version=2023-06-01) target, ?int tokenLifetimeSeconds, ?string workspaceID): [FederationRule](https://platform.claude.com/docs/en/api/php/organization/federation/rules?version=2023-06-01)

POST/v1/organizations/federation\_rules/{federation\_rule\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Federation Rule](https://platform.claude.com/docs/en/api/php/organization/federation/rules/archive?version=2023-06-01)

$client->organization->federation->rules->archive(string federationRuleID): [FederationRule](https://platform.claude.com/docs/en/api/php/organization/federation/rules?version=2023-06-01)

POST/v1/organizations/federation\_rules/{federation\_rule\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### OrganizationFederationRules[Workspaces](https://platform.claude.com/docs/en/api/php/organization/federation/rules/workspaces?version=2023-06-01)

##### [Add Federation Rule Workspace](https://platform.claude.com/docs/en/api/php/organization/federation/rules/workspaces/add?version=2023-06-01)

$client->organization->federation->rules->workspaces->add(string federationRuleID, string workspaceID): [FederationRuleWorkspace](https://platform.claude.com/docs/en/api/php/organization/federation/rules?version=2023-06-01)

POST/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Rule Workspaces](https://platform.claude.com/docs/en/api/php/organization/federation/rules/workspaces/list?version=2023-06-01)

$client->organization->federation->rules->workspaces->list(string federationRuleID, ?int limit, ?string page): PageCursor<[FederationRuleWorkspace](https://platform.claude.com/docs/en/api/php/organization/federation/rules?version=2023-06-01)>

GET/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Remove Federation Rule Workspace](https://platform.claude.com/docs/en/api/php/organization/federation/rules/workspaces/remove?version=2023-06-01)

$client->organization->federation->rules->workspaces->remove(string workspaceID, string federationRuleID): [WorkspaceRemoveResponse](https://platform.claude.com/docs/en/api/php/organization/federation/rules/workspaces?version=2023-06-01)

DELETE/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces/{workspace\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### Organization[Invites](https://platform.claude.com/docs/en/api/php/organization/invites?version=2023-06-01)

##### [Create Invite](https://platform.claude.com/docs/en/api/php/organization/invites/create?version=2023-06-01)

$client->organization->invites->create(string email, [Role](https://platform.claude.com/docs/en/api/php/organization/invites/create?version=2023-06-01) role, ?list<string> rbacGroupIDs): [OrganizationInvite](https://platform.claude.com/docs/en/api/php/organization/invites?version=2023-06-01)

POST/v1/organizations/invites

Invite a user to join the organization by email.

##### [List Invites](https://platform.claude.com/docs/en/api/php/organization/invites/list?version=2023-06-01)

$client->organization->invites->list(?string afterID, ?string beforeID, ?string email, ?int limit, ?list<string> roles, ?list<Status> statuses): Page<[OrganizationInvite](https://platform.claude.com/docs/en/api/php/organization/invites?version=2023-06-01)>

GET/v1/organizations/invites

List the organization's invites.

##### [Get Invite](https://platform.claude.com/docs/en/api/php/organization/invites/retrieve?version=2023-06-01)

$client->organization->invites->retrieve(string inviteID): [OrganizationInvite](https://platform.claude.com/docs/en/api/php/organization/invites?version=2023-06-01)

GET/v1/organizations/invites/{invite\_id}

Retrieve an invite by ID.

##### [Delete Invite](https://platform.claude.com/docs/en/api/php/organization/invites/delete?version=2023-06-01)

$client->organization->invites->delete(string inviteID): [InviteDeleteResponse](https://platform.claude.com/docs/en/api/php/organization/invites?version=2023-06-01)

DELETE/v1/organizations/invites/{invite\_id}

Delete a pending invite.

#### Organization[Service Accounts](https://platform.claude.com/docs/en/api/php/organization/service_accounts?version=2023-06-01)

##### [Create Service Account](https://platform.claude.com/docs/en/api/php/organization/service_accounts/create?version=2023-06-01)

$client->organization->serviceAccounts->create(string name, ?string description, ?[OrganizationRole](https://platform.claude.com/docs/en/api/php/organization/service_accounts/create?version=2023-06-01) organizationRole): [ServiceAccount](https://platform.claude.com/docs/en/api/php/organization/service_accounts?version=2023-06-01)

POST/v1/organizations/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Service Accounts](https://platform.claude.com/docs/en/api/php/organization/service_accounts/list?version=2023-06-01)

$client->organization->serviceAccounts->list(?bool includeArchived, ?int limit, ?string page): PageCursor<[ServiceAccount](https://platform.claude.com/docs/en/api/php/organization/service_accounts?version=2023-06-01)>

GET/v1/organizations/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Service Account](https://platform.claude.com/docs/en/api/php/organization/service_accounts/retrieve?version=2023-06-01)

$client->organization->serviceAccounts->retrieve(string serviceAccountID): [ServiceAccount](https://platform.claude.com/docs/en/api/php/organization/service_accounts?version=2023-06-01)

GET/v1/organizations/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Service Account](https://platform.claude.com/docs/en/api/php/organization/service_accounts/update?version=2023-06-01)

$client->organization->serviceAccounts->update(string serviceAccountID, ?string description, ?[OrganizationRole](https://platform.claude.com/docs/en/api/php/organization/service_accounts/update?version=2023-06-01) organizationRole): [ServiceAccount](https://platform.claude.com/docs/en/api/php/organization/service_accounts?version=2023-06-01)

POST/v1/organizations/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Service Account](https://platform.claude.com/docs/en/api/php/organization/service_accounts/archive?version=2023-06-01)

$client->organization->serviceAccounts->archive(string serviceAccountID): [ServiceAccount](https://platform.claude.com/docs/en/api/php/organization/service_accounts?version=2023-06-01)

POST/v1/organizations/service\_accounts/{service\_account\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### OrganizationService Accounts[Workspaces](https://platform.claude.com/docs/en/api/php/organization/service_accounts/workspaces?version=2023-06-01)

##### [Add Workspace To Service Account](https://platform.claude.com/docs/en/api/php/organization/service_accounts/workspaces/add?version=2023-06-01)

$client->organization->serviceAccounts->workspaces->add(string serviceAccountID, string workspaceID, [NoBillingWorkspaceRole](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01) workspaceRole): [ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/php/organization/service_accounts?version=2023-06-01)

POST/v1/organizations/service\_accounts/{service\_account\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Workspaces For Service Account](https://platform.claude.com/docs/en/api/php/organization/service_accounts/workspaces/list?version=2023-06-01)

$client->organization->serviceAccounts->workspaces->list(string serviceAccountID, ?int limit, ?string page): PageCursor<[ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/php/organization/service_accounts?version=2023-06-01)>

GET/v1/organizations/service\_accounts/{service\_account\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Remove Workspace From Service Account](https://platform.claude.com/docs/en/api/php/organization/service_accounts/workspaces/remove?version=2023-06-01)

$client->organization->serviceAccounts->workspaces->remove(string workspaceID, string serviceAccountID): [WorkspaceRemoveResponse](https://platform.claude.com/docs/en/api/php/organization/service_accounts/workspaces?version=2023-06-01)

DELETE/v1/organizations/service\_accounts/{service\_account\_id}/workspaces/{workspace\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### Organization[Users](https://platform.claude.com/docs/en/api/php/organization/users?version=2023-06-01)

##### [List Users](https://platform.claude.com/docs/en/api/php/organization/users/list?version=2023-06-01)

$client->organization->users->list(?string afterID, ?string beforeID, ?string email, ?int limit, ?list<string> roles): Page<[OrganizationUser](https://platform.claude.com/docs/en/api/php/organization/users?version=2023-06-01)>

GET/v1/organizations/users

List the organization's members.

##### [Get User](https://platform.claude.com/docs/en/api/php/organization/users/retrieve?version=2023-06-01)

$client->organization->users->retrieve(string userID): [OrganizationUser](https://platform.claude.com/docs/en/api/php/organization/users?version=2023-06-01)

GET/v1/organizations/users/{user\_id}

Retrieve a member of the organization by user ID.

##### [Update User](https://platform.claude.com/docs/en/api/php/organization/users/update?version=2023-06-01)

$client->organization->users->update(string userID, [Role](https://platform.claude.com/docs/en/api/php/organization/users/update?version=2023-06-01) role): [OrganizationUser](https://platform.claude.com/docs/en/api/php/organization/users?version=2023-06-01)

POST/v1/organizations/users/{user\_id}

Update a member's organization role.

##### [Remove User](https://platform.claude.com/docs/en/api/php/organization/users/remove?version=2023-06-01)

$client->organization->users->remove(string userID): [UserRemoveResponse](https://platform.claude.com/docs/en/api/php/organization/users?version=2023-06-01)

DELETE/v1/organizations/users/{user\_id}

Remove a member from the organization.

#### Organization[Workspaces](https://platform.claude.com/docs/en/api/php/organization/workspaces?version=2023-06-01)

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

#### OrganizationWorkspaces[Rate Limits](https://platform.claude.com/docs/en/api/php/organization/workspaces/rate_limits?version=2023-06-01)

##### [List Workspace Rate Limits](https://platform.claude.com/docs/en/api/php/organization/workspaces/rate_limits/list?version=2023-06-01)

$client->organization->workspaces->rateLimits->list(string workspaceID, ?[GroupType](https://platform.claude.com/docs/en/api/php/organization/workspaces/rate_limits/list?version=2023-06-01) groupType, ?bool includeInherited, ?int limit, ?string page): PageCursor<[WorkspaceRateLimit](https://platform.claude.com/docs/en/api/php/organization/workspaces/rate_limits?version=2023-06-01)>

GET/v1/organizations/workspaces/{workspace\_id}/rate\_limits

List a workspace's rate limits.

##### [Set Workspace Rate Limits](https://platform.claude.com/docs/en/api/php/organization/workspaces/rate_limits/update?version=2023-06-01)

$client->organization->workspaces->rateLimits->update(string rateLimitID, string workspaceID, list<[WorkspaceRateLimitUpdateValue](https://platform.claude.com/docs/en/api/php/organization/workspaces/rate_limits?version=2023-06-01)> limits): [WorkspaceRateLimit](https://platform.claude.com/docs/en/api/php/organization/workspaces/rate_limits?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/rate\_limits/{rate\_limit\_id}

Set or clear rate-limit overrides for one rate-limit group in a workspace.

#### OrganizationWorkspaces[Members](https://platform.claude.com/docs/en/api/php/organization/workspaces/members?version=2023-06-01)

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

#### OrganizationWorkspaces[Service Accounts](https://platform.claude.com/docs/en/api/php/organization/workspaces/service_accounts?version=2023-06-01)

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

#### Organization[Rate Limits](https://platform.claude.com/docs/en/api/php/organization/rate_limits?version=2023-06-01)

##### [List Organization Rate Limits](https://platform.claude.com/docs/en/api/php/organization/rate_limits/list?version=2023-06-01)

$client->organization->rateLimits->list(?[GroupType](https://platform.claude.com/docs/en/api/php/organization/rate_limits/list?version=2023-06-01) groupType, ?int limit, ?string model, ?string page): PageCursor<[OrganizationRateLimit](https://platform.claude.com/docs/en/api/php/organization/rate_limits?version=2023-06-01)>

GET/v1/organizations/rate\_limits

List Messages API rate limits for your organization.

#### Organization[Compliance Settings](https://platform.claude.com/docs/en/api/php/organization/compliance_settings?version=2023-06-01)

##### [Get Compliance Settings](https://platform.claude.com/docs/en/api/php/organization/compliance_settings/retrieve?version=2023-06-01)

$client->organization->complianceSettings->retrieve(): [OrganizationComplianceSettings](https://platform.claude.com/docs/en/api/php/organization/compliance_settings?version=2023-06-01)

GET/v1/organizations/compliance\_settings

Retrieve your organization's Compliance Settings.

##### [Update Compliance Settings](https://platform.claude.com/docs/en/api/php/organization/compliance_settings/update?version=2023-06-01)

$client->organization->complianceSettings->update([ComplianceSettingsStateParam](https://platform.claude.com/docs/en/api/php/organization/compliance_settings?version=2023-06-01) state): [OrganizationComplianceSettings](https://platform.claude.com/docs/en/api/php/organization/compliance_settings?version=2023-06-01)

POST/v1/organizations/compliance\_settings

Update your organization's Compliance Settings.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fphp%2Forganization+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
