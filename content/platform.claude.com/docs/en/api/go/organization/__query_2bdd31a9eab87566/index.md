# Organization

API versionAPI version: 2023-06-01

LanguageLanguage: Go

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/organization).

##### Endpoints

##### [Get Current Organization](https://platform.claude.com/docs/en/api/go/organization/retrieve?version=2023-06-01)

client.Organization.Get(ctx) (\*[OrganizationInfo](https://platform.claude.com/docs/en/api/go/organization?version=2023-06-01), error)

GET/v1/organizations/me

Retrieve information about the organization associated with the authenticated API key.

##### Models



type OrganizationInfo struct { Type: "organization"; ID; Name }



Type Organization

Object type.

For Organizations, this is always `"organization"`.

defaultorganization



ID string

ID of the Organization.

formatuuid

Name string

Name of the Organization.



type OrganizationRole string

One of the following:

const OrganizationRoleAdmin [OrganizationRole](https://platform.claude.com/docs/en/api/go/organization?version=2023-06-01) = "admin"

const OrganizationRoleBilling [OrganizationRole](https://platform.claude.com/docs/en/api/go/organization?version=2023-06-01) = "billing"

const OrganizationRoleClaudeCodeUser [OrganizationRole](https://platform.claude.com/docs/en/api/go/organization?version=2023-06-01) = "claude\_code\_user"

const OrganizationRoleDeveloper [OrganizationRole](https://platform.claude.com/docs/en/api/go/organization?version=2023-06-01) = "developer"

const OrganizationRoleManaged [OrganizationRole](https://platform.claude.com/docs/en/api/go/organization?version=2023-06-01) = "managed"

const OrganizationRoleMembershipAdmin [OrganizationRole](https://platform.claude.com/docs/en/api/go/organization?version=2023-06-01) = "membership\_admin"

const OrganizationRoleOwner [OrganizationRole](https://platform.claude.com/docs/en/api/go/organization?version=2023-06-01) = "owner"

const OrganizationRolePrimaryOwner [OrganizationRole](https://platform.claude.com/docs/en/api/go/organization?version=2023-06-01) = "primary\_owner"

const OrganizationRoleUser [OrganizationRole](https://platform.claude.com/docs/en/api/go/organization?version=2023-06-01) = "user"

#### Organization[API Keys](https://platform.claude.com/docs/en/api/go/organization/api_keys?version=2023-06-01)

##### [List API Keys](https://platform.claude.com/docs/en/api/go/organization/api_keys/list?version=2023-06-01)

client.Organization.APIKeys.List(ctx, query) (\*Page[[APIKey](https://platform.claude.com/docs/en/api/go/organization/api_keys?version=2023-06-01)], error)

GET/v1/organizations/api\_keys

##### [Retrieve API Key (Admin API)](https://platform.claude.com/docs/en/api/go/organization/api_keys/retrieve?version=2023-06-01)

client.Organization.APIKeys.Get(ctx, apiKeyID) (\*[APIKey](https://platform.claude.com/docs/en/api/go/organization/api_keys?version=2023-06-01), error)

GET/v1/organizations/api\_keys/{api\_key\_id}

Retrieve information about a single API key in your organization, looked up by its ID. This Admin API endpoint requires an Admin API key, is intended for programmatic key management, and never returns the key's secret value. To view or create your own API keys, go to [API keys](https://platform.claude.com/keys/api-keys) in the Claude Console.

##### [Update API Key](https://platform.claude.com/docs/en/api/go/organization/api_keys/update?version=2023-06-01)

client.Organization.APIKeys.Update(ctx, apiKeyID, body) (\*[APIKey](https://platform.claude.com/docs/en/api/go/organization/api_keys?version=2023-06-01), error)

POST/v1/organizations/api\_keys/{api\_key\_id}

#### Organization[External Keys](https://platform.claude.com/docs/en/api/go/organization/external_keys?version=2023-06-01)

##### [Create External Key](https://platform.claude.com/docs/en/api/go/organization/external_keys/create?version=2023-06-01)

client.Organization.ExternalKeys.New(ctx, body) (\*[ExternalKey](https://platform.claude.com/docs/en/api/go/organization/external_keys?version=2023-06-01), error)

POST/v1/organizations/external\_keys

Create an external key config owned by the caller's organization.

##### [List External Keys](https://platform.claude.com/docs/en/api/go/organization/external_keys/list?version=2023-06-01)

client.Organization.ExternalKeys.List(ctx, query) (\*PageCursor[[ExternalKey](https://platform.claude.com/docs/en/api/go/organization/external_keys?version=2023-06-01)], error)

GET/v1/organizations/external\_keys

List external key configs in the caller's organization.

##### [Get External Key](https://platform.claude.com/docs/en/api/go/organization/external_keys/retrieve?version=2023-06-01)

client.Organization.ExternalKeys.Get(ctx, externalKeyID) (\*[ExternalKey](https://platform.claude.com/docs/en/api/go/organization/external_keys?version=2023-06-01), error)

GET/v1/organizations/external\_keys/{external\_key\_id}

Retrieve a single external key config in the caller's organization by ID.

##### [Update External Key](https://platform.claude.com/docs/en/api/go/organization/external_keys/update?version=2023-06-01)

client.Organization.ExternalKeys.Update(ctx, externalKeyID, body) (\*[ExternalKey](https://platform.claude.com/docs/en/api/go/organization/external_keys?version=2023-06-01), error)

POST/v1/organizations/external\_keys/{external\_key\_id}

Partially update an external key config. Omitted fields are left unchanged.

##### [Delete External Key](https://platform.claude.com/docs/en/api/go/organization/external_keys/delete?version=2023-06-01)

client.Organization.ExternalKeys.Delete(ctx, externalKeyID) (\*[OrganizationExternalKeyDeleteResponse](https://platform.claude.com/docs/en/api/go/organization/external_keys?version=2023-06-01), error)

DELETE/v1/organizations/external\_keys/{external\_key\_id}

Delete an external key config.

##### [Validate External Key](https://platform.claude.com/docs/en/api/go/organization/external_keys/validate?version=2023-06-01)

client.Organization.ExternalKeys.Validate(ctx, externalKeyID) (\*[OrganizationExternalKeyValidateResponse](https://platform.claude.com/docs/en/api/go/organization/external_keys?version=2023-06-01), error)

POST/v1/organizations/external\_keys/{external\_key\_id}/validate

Validate an external key config against the customer's KMS.

#### OrganizationFederation[Issuers](https://platform.claude.com/docs/en/api/go/organization/federation/issuers?version=2023-06-01)

##### [Create Federation Issuer](https://platform.claude.com/docs/en/api/go/organization/federation/issuers/create?version=2023-06-01)

client.Organization.Federation.Issuers.New(ctx, body) (\*[FederationIssuer](https://platform.claude.com/docs/en/api/go/organization/federation/issuers?version=2023-06-01), error)

POST/v1/organizations/federation\_issuers

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Issuers](https://platform.claude.com/docs/en/api/go/organization/federation/issuers/list?version=2023-06-01)

client.Organization.Federation.Issuers.List(ctx, query) (\*PageCursor[[FederationIssuer](https://platform.claude.com/docs/en/api/go/organization/federation/issuers?version=2023-06-01)], error)

GET/v1/organizations/federation\_issuers

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Federation Issuer](https://platform.claude.com/docs/en/api/go/organization/federation/issuers/retrieve?version=2023-06-01)

client.Organization.Federation.Issuers.Get(ctx, federationIssuerID) (\*[FederationIssuer](https://platform.claude.com/docs/en/api/go/organization/federation/issuers?version=2023-06-01), error)

GET/v1/organizations/federation\_issuers/{federation\_issuer\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Federation Issuer](https://platform.claude.com/docs/en/api/go/organization/federation/issuers/update?version=2023-06-01)

client.Organization.Federation.Issuers.Update(ctx, federationIssuerID, body) (\*[FederationIssuer](https://platform.claude.com/docs/en/api/go/organization/federation/issuers?version=2023-06-01), error)

POST/v1/organizations/federation\_issuers/{federation\_issuer\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Federation Issuer](https://platform.claude.com/docs/en/api/go/organization/federation/issuers/archive?version=2023-06-01)

client.Organization.Federation.Issuers.Archive(ctx, federationIssuerID) (\*[FederationIssuer](https://platform.claude.com/docs/en/api/go/organization/federation/issuers?version=2023-06-01), error)

POST/v1/organizations/federation\_issuers/{federation\_issuer\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### OrganizationFederation[Rules](https://platform.claude.com/docs/en/api/go/organization/federation/rules?version=2023-06-01)

##### [Create Federation Rule](https://platform.claude.com/docs/en/api/go/organization/federation/rules/create?version=2023-06-01)

client.Organization.Federation.Rules.New(ctx, body) (\*[FederationRule](https://platform.claude.com/docs/en/api/go/organization/federation/rules?version=2023-06-01), error)

POST/v1/organizations/federation\_rules

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Rules](https://platform.claude.com/docs/en/api/go/organization/federation/rules/list?version=2023-06-01)

client.Organization.Federation.Rules.List(ctx, query) (\*PageCursor[[FederationRule](https://platform.claude.com/docs/en/api/go/organization/federation/rules?version=2023-06-01)], error)

GET/v1/organizations/federation\_rules

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Federation Rule](https://platform.claude.com/docs/en/api/go/organization/federation/rules/retrieve?version=2023-06-01)

client.Organization.Federation.Rules.Get(ctx, federationRuleID) (\*[FederationRule](https://platform.claude.com/docs/en/api/go/organization/federation/rules?version=2023-06-01), error)

GET/v1/organizations/federation\_rules/{federation\_rule\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Federation Rule](https://platform.claude.com/docs/en/api/go/organization/federation/rules/update?version=2023-06-01)

client.Organization.Federation.Rules.Update(ctx, federationRuleID, body) (\*[FederationRule](https://platform.claude.com/docs/en/api/go/organization/federation/rules?version=2023-06-01), error)

POST/v1/organizations/federation\_rules/{federation\_rule\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Federation Rule](https://platform.claude.com/docs/en/api/go/organization/federation/rules/archive?version=2023-06-01)

client.Organization.Federation.Rules.Archive(ctx, federationRuleID) (\*[FederationRule](https://platform.claude.com/docs/en/api/go/organization/federation/rules?version=2023-06-01), error)

POST/v1/organizations/federation\_rules/{federation\_rule\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### OrganizationFederationRules[Workspaces](https://platform.claude.com/docs/en/api/go/organization/federation/rules/workspaces?version=2023-06-01)

##### [Add Federation Rule Workspace](https://platform.claude.com/docs/en/api/go/organization/federation/rules/workspaces/add?version=2023-06-01)

client.Organization.Federation.Rules.Workspaces.Add(ctx, federationRuleID, body) (\*[FederationRuleWorkspace](https://platform.claude.com/docs/en/api/go/organization/federation/rules?version=2023-06-01), error)

POST/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Rule Workspaces](https://platform.claude.com/docs/en/api/go/organization/federation/rules/workspaces/list?version=2023-06-01)

client.Organization.Federation.Rules.Workspaces.List(ctx, federationRuleID, query) (\*PageCursor[[FederationRuleWorkspace](https://platform.claude.com/docs/en/api/go/organization/federation/rules?version=2023-06-01)], error)

GET/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Remove Federation Rule Workspace](https://platform.claude.com/docs/en/api/go/organization/federation/rules/workspaces/remove?version=2023-06-01)

client.Organization.Federation.Rules.Workspaces.Remove(ctx, workspaceID, body) (\*[OrganizationFederationRuleWorkspaceRemoveResponse](https://platform.claude.com/docs/en/api/go/organization/federation/rules/workspaces?version=2023-06-01), error)

DELETE/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces/{workspace\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### Organization[Invites](https://platform.claude.com/docs/en/api/go/organization/invites?version=2023-06-01)

##### [Create Invite](https://platform.claude.com/docs/en/api/go/organization/invites/create?version=2023-06-01)

client.Organization.Invites.New(ctx, body) (\*[OrganizationInvite](https://platform.claude.com/docs/en/api/go/organization/invites?version=2023-06-01), error)

POST/v1/organizations/invites

Invite a user to join the organization by email.

##### [List Invites](https://platform.claude.com/docs/en/api/go/organization/invites/list?version=2023-06-01)

client.Organization.Invites.List(ctx, query) (\*Page[[OrganizationInvite](https://platform.claude.com/docs/en/api/go/organization/invites?version=2023-06-01)], error)

GET/v1/organizations/invites

List the organization's invites.

##### [Get Invite](https://platform.claude.com/docs/en/api/go/organization/invites/retrieve?version=2023-06-01)

client.Organization.Invites.Get(ctx, inviteID) (\*[OrganizationInvite](https://platform.claude.com/docs/en/api/go/organization/invites?version=2023-06-01), error)

GET/v1/organizations/invites/{invite\_id}

Retrieve an invite by ID.

##### [Delete Invite](https://platform.claude.com/docs/en/api/go/organization/invites/delete?version=2023-06-01)

client.Organization.Invites.Delete(ctx, inviteID) (\*[OrganizationInviteDeleteResponse](https://platform.claude.com/docs/en/api/go/organization/invites?version=2023-06-01), error)

DELETE/v1/organizations/invites/{invite\_id}

Delete a pending invite.

#### Organization[Service Accounts](https://platform.claude.com/docs/en/api/go/organization/service_accounts?version=2023-06-01)

##### [Create Service Account](https://platform.claude.com/docs/en/api/go/organization/service_accounts/create?version=2023-06-01)

client.Organization.ServiceAccounts.New(ctx, body) (\*[ServiceAccount](https://platform.claude.com/docs/en/api/go/organization/service_accounts?version=2023-06-01), error)

POST/v1/organizations/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Service Accounts](https://platform.claude.com/docs/en/api/go/organization/service_accounts/list?version=2023-06-01)

client.Organization.ServiceAccounts.List(ctx, query) (\*PageCursor[[ServiceAccount](https://platform.claude.com/docs/en/api/go/organization/service_accounts?version=2023-06-01)], error)

GET/v1/organizations/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Service Account](https://platform.claude.com/docs/en/api/go/organization/service_accounts/retrieve?version=2023-06-01)

client.Organization.ServiceAccounts.Get(ctx, serviceAccountID) (\*[ServiceAccount](https://platform.claude.com/docs/en/api/go/organization/service_accounts?version=2023-06-01), error)

GET/v1/organizations/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Service Account](https://platform.claude.com/docs/en/api/go/organization/service_accounts/update?version=2023-06-01)

client.Organization.ServiceAccounts.Update(ctx, serviceAccountID, body) (\*[ServiceAccount](https://platform.claude.com/docs/en/api/go/organization/service_accounts?version=2023-06-01), error)

POST/v1/organizations/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Service Account](https://platform.claude.com/docs/en/api/go/organization/service_accounts/archive?version=2023-06-01)

client.Organization.ServiceAccounts.Archive(ctx, serviceAccountID) (\*[ServiceAccount](https://platform.claude.com/docs/en/api/go/organization/service_accounts?version=2023-06-01), error)

POST/v1/organizations/service\_accounts/{service\_account\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### OrganizationService Accounts[Workspaces](https://platform.claude.com/docs/en/api/go/organization/service_accounts/workspaces?version=2023-06-01)

##### [Add Workspace To Service Account](https://platform.claude.com/docs/en/api/go/organization/service_accounts/workspaces/add?version=2023-06-01)

client.Organization.ServiceAccounts.Workspaces.Add(ctx, serviceAccountID, body) (\*[ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/go/organization/service_accounts?version=2023-06-01), error)

POST/v1/organizations/service\_accounts/{service\_account\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Workspaces For Service Account](https://platform.claude.com/docs/en/api/go/organization/service_accounts/workspaces/list?version=2023-06-01)

client.Organization.ServiceAccounts.Workspaces.List(ctx, serviceAccountID, query) (\*PageCursor[[ServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/go/organization/service_accounts?version=2023-06-01)], error)

GET/v1/organizations/service\_accounts/{service\_account\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Remove Workspace From Service Account](https://platform.claude.com/docs/en/api/go/organization/service_accounts/workspaces/remove?version=2023-06-01)

client.Organization.ServiceAccounts.Workspaces.Remove(ctx, workspaceID, body) (\*[OrganizationServiceAccountWorkspaceRemoveResponse](https://platform.claude.com/docs/en/api/go/organization/service_accounts/workspaces?version=2023-06-01), error)

DELETE/v1/organizations/service\_accounts/{service\_account\_id}/workspaces/{workspace\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### Organization[Users](https://platform.claude.com/docs/en/api/go/organization/users?version=2023-06-01)

##### [List Users](https://platform.claude.com/docs/en/api/go/organization/users/list?version=2023-06-01)

client.Organization.Users.List(ctx, query) (\*Page[[OrganizationUser](https://platform.claude.com/docs/en/api/go/organization/users?version=2023-06-01)], error)

GET/v1/organizations/users

List the organization's members.

##### [Get User](https://platform.claude.com/docs/en/api/go/organization/users/retrieve?version=2023-06-01)

client.Organization.Users.Get(ctx, userID) (\*[OrganizationUser](https://platform.claude.com/docs/en/api/go/organization/users?version=2023-06-01), error)

GET/v1/organizations/users/{user\_id}

Retrieve a member of the organization by user ID.

##### [Update User](https://platform.claude.com/docs/en/api/go/organization/users/update?version=2023-06-01)

client.Organization.Users.Update(ctx, userID, body) (\*[OrganizationUser](https://platform.claude.com/docs/en/api/go/organization/users?version=2023-06-01), error)

POST/v1/organizations/users/{user\_id}

Update a member's organization role.

##### [Remove User](https://platform.claude.com/docs/en/api/go/organization/users/remove?version=2023-06-01)

client.Organization.Users.Remove(ctx, userID) (\*[OrganizationUserRemoveResponse](https://platform.claude.com/docs/en/api/go/organization/users?version=2023-06-01), error)

DELETE/v1/organizations/users/{user\_id}

Remove a member from the organization.

#### Organization[Workspaces](https://platform.claude.com/docs/en/api/go/organization/workspaces?version=2023-06-01)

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

#### OrganizationWorkspaces[Rate Limits](https://platform.claude.com/docs/en/api/go/organization/workspaces/rate_limits?version=2023-06-01)

##### [List Workspace Rate Limits](https://platform.claude.com/docs/en/api/go/organization/workspaces/rate_limits/list?version=2023-06-01)

client.Organization.Workspaces.RateLimits.List(ctx, workspaceID, query) (\*PageCursor[[WorkspaceRateLimit](https://platform.claude.com/docs/en/api/go/organization/workspaces/rate_limits?version=2023-06-01)], error)

GET/v1/organizations/workspaces/{workspace\_id}/rate\_limits

List a workspace's rate limits.

##### [Set Workspace Rate Limits](https://platform.claude.com/docs/en/api/go/organization/workspaces/rate_limits/update?version=2023-06-01)

client.Organization.Workspaces.RateLimits.Update(ctx, rateLimitID, params) (\*[WorkspaceRateLimit](https://platform.claude.com/docs/en/api/go/organization/workspaces/rate_limits?version=2023-06-01), error)

POST/v1/organizations/workspaces/{workspace\_id}/rate\_limits/{rate\_limit\_id}

Set or clear rate-limit overrides for one rate-limit group in a workspace.

#### OrganizationWorkspaces[Members](https://platform.claude.com/docs/en/api/go/organization/workspaces/members?version=2023-06-01)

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

#### OrganizationWorkspaces[Service Accounts](https://platform.claude.com/docs/en/api/go/organization/workspaces/service_accounts?version=2023-06-01)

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

#### Organization[Rate Limits](https://platform.claude.com/docs/en/api/go/organization/rate_limits?version=2023-06-01)

##### [List Organization Rate Limits](https://platform.claude.com/docs/en/api/go/organization/rate_limits/list?version=2023-06-01)

client.Organization.RateLimits.List(ctx, query) (\*PageCursor[[OrganizationRateLimit](https://platform.claude.com/docs/en/api/go/organization/rate_limits?version=2023-06-01)], error)

GET/v1/organizations/rate\_limits

List Messages API rate limits for your organization.

#### Organization[Compliance Settings](https://platform.claude.com/docs/en/api/go/organization/compliance_settings?version=2023-06-01)

##### [Get Compliance Settings](https://platform.claude.com/docs/en/api/go/organization/compliance_settings/retrieve?version=2023-06-01)

client.Organization.ComplianceSettings.Get(ctx) (\*[OrganizationComplianceSettings](https://platform.claude.com/docs/en/api/go/organization/compliance_settings?version=2023-06-01), error)

GET/v1/organizations/compliance\_settings

Retrieve your organization's Compliance Settings.

##### [Update Compliance Settings](https://platform.claude.com/docs/en/api/go/organization/compliance_settings/update?version=2023-06-01)

client.Organization.ComplianceSettings.Update(ctx, body) (\*[OrganizationComplianceSettings](https://platform.claude.com/docs/en/api/go/organization/compliance_settings?version=2023-06-01), error)

POST/v1/organizations/compliance\_settings

Update your organization's Compliance Settings.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Forganization+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
