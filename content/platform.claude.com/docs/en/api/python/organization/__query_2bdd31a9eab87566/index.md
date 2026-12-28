# Organization

API versionAPI version: 2023-06-01

LanguageLanguage: Python

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/python/organization).

##### Endpoints

##### [Get Current Organization](https://platform.claude.com/docs/en/api/python/organization/retrieve?version=2023-06-01)

organization.retrieve() -> [OrganizationInfo](https://platform.claude.com/docs/en/api/python/organization?version=2023-06-01)

GET/v1/organizations/me

Retrieve information about the organization associated with the authenticated API key.

##### Models



class OrganizationInfo: type: "organization"; id; name



type: Literal["organization"]

Object type.

For Organizations, this is always `"organization"`.

defaultorganization



id: str

ID of the Organization.

formatuuid

name: str

Name of the Organization.



type OrganizationRole = Literal["admin", "billing", "claude\_code\_user", 6 more]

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

#### Organization[API Keys](https://platform.claude.com/docs/en/api/python/organization/api_keys?version=2023-06-01)

##### [List API Keys](https://platform.claude.com/docs/en/api/python/organization/api_keys/list?version=2023-06-01)

organization.api\_keys.list(\*\*kwargs) -> SyncPage[[APIKey](https://platform.claude.com/docs/en/api/python/organization/api_keys?version=2023-06-01)]

GET/v1/organizations/api\_keys

##### [Retrieve API Key (Admin API)](https://platform.claude.com/docs/en/api/python/organization/api_keys/retrieve?version=2023-06-01)

organization.api\_keys.retrieve(api\_key\_id) -> [APIKey](https://platform.claude.com/docs/en/api/python/organization/api_keys?version=2023-06-01)

GET/v1/organizations/api\_keys/{api\_key\_id}

Retrieve information about a single API key in your organization, looked up by its ID. This Admin API endpoint requires an Admin API key, is intended for programmatic key management, and never returns the key's secret value. To view or create your own API keys, go to [API keys](https://platform.claude.com/keys/api-keys) in the Claude Console.

##### [Update API Key](https://platform.claude.com/docs/en/api/python/organization/api_keys/update?version=2023-06-01)

organization.api\_keys.update(api\_key\_id, \*\*kwargs) -> [APIKey](https://platform.claude.com/docs/en/api/python/organization/api_keys?version=2023-06-01)

POST/v1/organizations/api\_keys/{api\_key\_id}

#### Organization[External Keys](https://platform.claude.com/docs/en/api/python/organization/external_keys?version=2023-06-01)

##### [Create External Key](https://platform.claude.com/docs/en/api/python/organization/external_keys/create?version=2023-06-01)

organization.external\_keys.create(\*\*kwargs) -> [ExternalKey](https://platform.claude.com/docs/en/api/python/organization/external_keys?version=2023-06-01)

POST/v1/organizations/external\_keys

Create an external key config owned by the caller's organization.

##### [List External Keys](https://platform.claude.com/docs/en/api/python/organization/external_keys/list?version=2023-06-01)

organization.external\_keys.list(\*\*kwargs) -> SyncPageCursor[[ExternalKey](https://platform.claude.com/docs/en/api/python/organization/external_keys?version=2023-06-01)]

GET/v1/organizations/external\_keys

List external key configs in the caller's organization.

##### [Get External Key](https://platform.claude.com/docs/en/api/python/organization/external_keys/retrieve?version=2023-06-01)

organization.external\_keys.retrieve(external\_key\_id) -> [ExternalKey](https://platform.claude.com/docs/en/api/python/organization/external_keys?version=2023-06-01)

GET/v1/organizations/external\_keys/{external\_key\_id}

Retrieve a single external key config in the caller's organization by ID.

##### [Update External Key](https://platform.claude.com/docs/en/api/python/organization/external_keys/update?version=2023-06-01)

organization.external\_keys.update(external\_key\_id, \*\*kwargs) -> [ExternalKey](https://platform.claude.com/docs/en/api/python/organization/external_keys?version=2023-06-01)

POST/v1/organizations/external\_keys/{external\_key\_id}

Partially update an external key config. Omitted fields are left unchanged.

##### [Delete External Key](https://platform.claude.com/docs/en/api/python/organization/external_keys/delete?version=2023-06-01)

organization.external\_keys.delete(external\_key\_id) -> [ExternalKeyDeleteResponse](https://platform.claude.com/docs/en/api/python/organization/external_keys?version=2023-06-01)

DELETE/v1/organizations/external\_keys/{external\_key\_id}

Delete an external key config.

##### [Validate External Key](https://platform.claude.com/docs/en/api/python/organization/external_keys/validate?version=2023-06-01)

organization.external\_keys.validate(external\_key\_id) -> [ExternalKeyValidateResponse](https://platform.claude.com/docs/en/api/python/organization/external_keys?version=2023-06-01)

POST/v1/organizations/external\_keys/{external\_key\_id}/validate

Validate an external key config against the customer's KMS.

#### OrganizationFederation[Issuers](https://platform.claude.com/docs/en/api/python/organization/federation/issuers?version=2023-06-01)

##### [Create Federation Issuer](https://platform.claude.com/docs/en/api/python/organization/federation/issuers/create?version=2023-06-01)

organization.federation.issuers.create(\*\*kwargs) -> [FederationIssuer](https://platform.claude.com/docs/en/api/python/organization/federation/issuers?version=2023-06-01)

POST/v1/organizations/federation\_issuers

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Issuers](https://platform.claude.com/docs/en/api/python/organization/federation/issuers/list?version=2023-06-01)

organization.federation.issuers.list(\*\*kwargs) -> SyncPageCursor[[FederationIssuer](https://platform.claude.com/docs/en/api/python/organization/federation/issuers?version=2023-06-01)]

GET/v1/organizations/federation\_issuers

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Federation Issuer](https://platform.claude.com/docs/en/api/python/organization/federation/issuers/retrieve?version=2023-06-01)

organization.federation.issuers.retrieve(federation\_issuer\_id) -> [FederationIssuer](https://platform.claude.com/docs/en/api/python/organization/federation/issuers?version=2023-06-01)

GET/v1/organizations/federation\_issuers/{federation\_issuer\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Federation Issuer](https://platform.claude.com/docs/en/api/python/organization/federation/issuers/update?version=2023-06-01)

organization.federation.issuers.update(federation\_issuer\_id, \*\*kwargs) -> [FederationIssuer](https://platform.claude.com/docs/en/api/python/organization/federation/issuers?version=2023-06-01)

POST/v1/organizations/federation\_issuers/{federation\_issuer\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Federation Issuer](https://platform.claude.com/docs/en/api/python/organization/federation/issuers/archive?version=2023-06-01)

organization.federation.issuers.archive(federation\_issuer\_id) -> [FederationIssuer](https://platform.claude.com/docs/en/api/python/organization/federation/issuers?version=2023-06-01)

POST/v1/organizations/federation\_issuers/{federation\_issuer\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### OrganizationFederation[Rules](https://platform.claude.com/docs/en/api/python/organization/federation/rules?version=2023-06-01)

##### [Create Federation Rule](https://platform.claude.com/docs/en/api/python/organization/federation/rules/create?version=2023-06-01)

organization.federation.rules.create(\*\*kwargs) -> [FederationRule](https://platform.claude.com/docs/en/api/python/organization/federation/rules?version=2023-06-01)

POST/v1/organizations/federation\_rules

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Rules](https://platform.claude.com/docs/en/api/python/organization/federation/rules/list?version=2023-06-01)

organization.federation.rules.list(\*\*kwargs) -> SyncPageCursor[[FederationRule](https://platform.claude.com/docs/en/api/python/organization/federation/rules?version=2023-06-01)]

GET/v1/organizations/federation\_rules

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Federation Rule](https://platform.claude.com/docs/en/api/python/organization/federation/rules/retrieve?version=2023-06-01)

organization.federation.rules.retrieve(federation\_rule\_id) -> [FederationRule](https://platform.claude.com/docs/en/api/python/organization/federation/rules?version=2023-06-01)

GET/v1/organizations/federation\_rules/{federation\_rule\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Federation Rule](https://platform.claude.com/docs/en/api/python/organization/federation/rules/update?version=2023-06-01)

organization.federation.rules.update(federation\_rule\_id, \*\*kwargs) -> [FederationRule](https://platform.claude.com/docs/en/api/python/organization/federation/rules?version=2023-06-01)

POST/v1/organizations/federation\_rules/{federation\_rule\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Federation Rule](https://platform.claude.com/docs/en/api/python/organization/federation/rules/archive?version=2023-06-01)

organization.federation.rules.archive(federation\_rule\_id) -> [FederationRule](https://platform.claude.com/docs/en/api/python/organization/federation/rules?version=2023-06-01)

POST/v1/organizations/federation\_rules/{federation\_rule\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### OrganizationFederationRules[Workspaces](https://platform.claude.com/docs/en/api/python/organization/federation/rules/workspaces?version=2023-06-01)

##### [Add Federation Rule Workspace](https://platform.claude.com/docs/en/api/python/organization/federation/rules/workspaces/add?version=2023-06-01)

organization.federation.rules.workspaces.add(federation\_rule\_id, \*\*kwargs) -> [FederationRuleWorkspace](https://platform.claude.com/docs/en/api/python/organization/federation/rules?version=2023-06-01)

POST/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Rule Workspaces](https://platform.claude.com/docs/en/api/python/organization/federation/rules/workspaces/list?version=2023-06-01)

organization.federation.rules.workspaces.list(federation\_rule\_id, \*\*kwargs) -> SyncPageCursor[[FederationRuleWorkspace](https://platform.claude.com/docs/en/api/python/organization/federation/rules?version=2023-06-01)]

GET/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Remove Federation Rule Workspace](https://platform.claude.com/docs/en/api/python/organization/federation/rules/workspaces/remove?version=2023-06-01)

organization.federation.rules.workspaces.remove(workspace\_id, \*\*kwargs) -> [WorkspaceRemoveResponse](https://platform.claude.com/docs/en/api/python/organization/federation/rules/workspaces?version=2023-06-01)

DELETE/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces/{workspace\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### Organization[Invites](https://platform.claude.com/docs/en/api/python/organization/invites?version=2023-06-01)

##### [Create Invite](https://platform.claude.com/docs/en/api/python/organization/invites/create?version=2023-06-01)

organization.invites.create(\*\*kwargs) -> [OrganizationInvite](https://platform.claude.com/docs/en/api/python/organization/invites?version=2023-06-01)

POST/v1/organizations/invites

Invite a user to join the organization by email.

##### [List Invites](https://platform.claude.com/docs/en/api/python/organization/invites/list?version=2023-06-01)

organization.invites.list(\*\*kwargs) -> SyncPage[[OrganizationInvite](https://platform.claude.com/docs/en/api/python/organization/invites?version=2023-06-01)]

GET/v1/organizations/invites

List the organization's invites.

##### [Get Invite](https://platform.claude.com/docs/en/api/python/organization/invites/retrieve?version=2023-06-01)

organization.invites.retrieve(invite\_id) -> [OrganizationInvite](https://platform.claude.com/docs/en/api/python/organization/invites?version=2023-06-01)

GET/v1/organizations/invites/{invite\_id}

Retrieve an invite by ID.

##### [Delete Invite](https://platform.claude.com/docs/en/api/python/organization/invites/delete?version=2023-06-01)

organization.invites.delete(invite\_id) -> [InviteDeleteResponse](https://platform.claude.com/docs/en/api/python/organization/invites?version=2023-06-01)

DELETE/v1/organizations/invites/{invite\_id}

Delete a pending invite.

#### Organization[Service Accounts](https://platform.claude.com/docs/en/api/python/organization/service_accounts?version=2023-06-01)

##### [Create Service Account](https://platform.claude.com/docs/en/api/python/organization/service_accounts/create?version=2023-06-01)

organization.service\_accounts.create(\*\*kwargs) -> [ServiceAccount](https://platform.claude.com/docs/en/api/python/organization/service_accounts?version=2023-06-01)

POST/v1/organizations/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Service Accounts](https://platform.claude.com/docs/en/api/python/organization/service_accounts/list?version=2023-06-01)

organization.service\_accounts.list(\*\*kwargs) -> SyncPageCursor[[ServiceAccount](https://platform.claude.com/docs/en/api/python/organization/service_accounts?version=2023-06-01)]

GET/v1/organizations/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Service Account](https://platform.claude.com/docs/en/api/python/organization/service_accounts/retrieve?version=2023-06-01)

organization.service\_accounts.retrieve(service\_account\_id) -> [ServiceAccount](https://platform.claude.com/docs/en/api/python/organization/service_accounts?version=2023-06-01)

GET/v1/organizations/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Service Account](https://platform.claude.com/docs/en/api/python/organization/service_accounts/update?version=2023-06-01)

organization.service\_accounts.update(service\_account\_id, \*\*kwargs) -> [ServiceAccount](https://platform.claude.com/docs/en/api/python/organization/service_accounts?version=2023-06-01)

POST/v1/organizations/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Service Account](https://platform.claude.com/docs/en/api/python/organization/service_accounts/archive?version=2023-06-01)

organization.service\_accounts.archive(service\_account\_id) -> [ServiceAccount](https://platform.claude.com/docs/en/api/python/organization/service_accounts?version=2023-06-01)

POST/v1/organizations/service\_accounts/{service\_account\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### OrganizationService Accounts[Workspaces](https://platform.claude.com/docs/en/api/python/organization/service_accounts/workspaces?version=2023-06-01)

##### [Add Workspace To Service Account](https://platform.claude.com/docs/en/api/python/organization/service_accounts/workspaces/add?version=2023-06-01)

organization.service\_accounts.workspaces.add(service\_account\_id, \*\*kwargs) -> [ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/python/organization/service_accounts?version=2023-06-01)

POST/v1/organizations/service\_accounts/{service\_account\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Workspaces For Service Account](https://platform.claude.com/docs/en/api/python/organization/service_accounts/workspaces/list?version=2023-06-01)

organization.service\_accounts.workspaces.list(service\_account\_id, \*\*kwargs) -> SyncPageCursor[[ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/python/organization/service_accounts?version=2023-06-01)]

GET/v1/organizations/service\_accounts/{service\_account\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Remove Workspace From Service Account](https://platform.claude.com/docs/en/api/python/organization/service_accounts/workspaces/remove?version=2023-06-01)

organization.service\_accounts.workspaces.remove(workspace\_id, \*\*kwargs) -> [WorkspaceRemoveResponse](https://platform.claude.com/docs/en/api/python/organization/service_accounts/workspaces?version=2023-06-01)

DELETE/v1/organizations/service\_accounts/{service\_account\_id}/workspaces/{workspace\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### Organization[Users](https://platform.claude.com/docs/en/api/python/organization/users?version=2023-06-01)

##### [List Users](https://platform.claude.com/docs/en/api/python/organization/users/list?version=2023-06-01)

organization.users.list(\*\*kwargs) -> SyncPage[[OrganizationUser](https://platform.claude.com/docs/en/api/python/organization/users?version=2023-06-01)]

GET/v1/organizations/users

List the organization's members.

##### [Get User](https://platform.claude.com/docs/en/api/python/organization/users/retrieve?version=2023-06-01)

organization.users.retrieve(user\_id) -> [OrganizationUser](https://platform.claude.com/docs/en/api/python/organization/users?version=2023-06-01)

GET/v1/organizations/users/{user\_id}

Retrieve a member of the organization by user ID.

##### [Update User](https://platform.claude.com/docs/en/api/python/organization/users/update?version=2023-06-01)

organization.users.update(user\_id, \*\*kwargs) -> [OrganizationUser](https://platform.claude.com/docs/en/api/python/organization/users?version=2023-06-01)

POST/v1/organizations/users/{user\_id}

Update a member's organization role.

##### [Remove User](https://platform.claude.com/docs/en/api/python/organization/users/remove?version=2023-06-01)

organization.users.remove(user\_id) -> [UserRemoveResponse](https://platform.claude.com/docs/en/api/python/organization/users?version=2023-06-01)

DELETE/v1/organizations/users/{user\_id}

Remove a member from the organization.

#### Organization[Workspaces](https://platform.claude.com/docs/en/api/python/organization/workspaces?version=2023-06-01)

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

#### OrganizationWorkspaces[Rate Limits](https://platform.claude.com/docs/en/api/python/organization/workspaces/rate_limits?version=2023-06-01)

##### [List Workspace Rate Limits](https://platform.claude.com/docs/en/api/python/organization/workspaces/rate_limits/list?version=2023-06-01)

organization.workspaces.rate\_limits.list(workspace\_id, \*\*kwargs) -> SyncPageCursor[[WorkspaceRateLimit](https://platform.claude.com/docs/en/api/python/organization/workspaces/rate_limits?version=2023-06-01)]

GET/v1/organizations/workspaces/{workspace\_id}/rate\_limits

List a workspace's rate limits.

##### [Set Workspace Rate Limits](https://platform.claude.com/docs/en/api/python/organization/workspaces/rate_limits/update?version=2023-06-01)

organization.workspaces.rate\_limits.update(rate\_limit\_id, \*\*kwargs) -> [WorkspaceRateLimit](https://platform.claude.com/docs/en/api/python/organization/workspaces/rate_limits?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/rate\_limits/{rate\_limit\_id}

Set or clear rate-limit overrides for one rate-limit group in a workspace.

#### OrganizationWorkspaces[Members](https://platform.claude.com/docs/en/api/python/organization/workspaces/members?version=2023-06-01)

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

#### OrganizationWorkspaces[Service Accounts](https://platform.claude.com/docs/en/api/python/organization/workspaces/service_accounts?version=2023-06-01)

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

#### Organization[Rate Limits](https://platform.claude.com/docs/en/api/python/organization/rate_limits?version=2023-06-01)

##### [List Organization Rate Limits](https://platform.claude.com/docs/en/api/python/organization/rate_limits/list?version=2023-06-01)

organization.rate\_limits.list(\*\*kwargs) -> SyncPageCursor[[OrganizationRateLimit](https://platform.claude.com/docs/en/api/python/organization/rate_limits?version=2023-06-01)]

GET/v1/organizations/rate\_limits

List Messages API rate limits for your organization.

#### Organization[Compliance Settings](https://platform.claude.com/docs/en/api/python/organization/compliance_settings?version=2023-06-01)

##### [Get Compliance Settings](https://platform.claude.com/docs/en/api/python/organization/compliance_settings/retrieve?version=2023-06-01)

organization.compliance\_settings.retrieve() -> [OrganizationComplianceSettings](https://platform.claude.com/docs/en/api/python/organization/compliance_settings?version=2023-06-01)

GET/v1/organizations/compliance\_settings

Retrieve your organization's Compliance Settings.

##### [Update Compliance Settings](https://platform.claude.com/docs/en/api/python/organization/compliance_settings/update?version=2023-06-01)

organization.compliance\_settings.update(\*\*kwargs) -> [OrganizationComplianceSettings](https://platform.claude.com/docs/en/api/python/organization/compliance_settings?version=2023-06-01)

POST/v1/organizations/compliance\_settings

Update your organization's Compliance Settings.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fpython%2Forganization+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
