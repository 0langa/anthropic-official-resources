# Organization

API versionAPI version: 2023-06-01

LanguageLanguage: Go

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization).

##### Endpoints

##### [Get Current Organization](https://platform.claude.com/docs/en/api/go/beta/organization/retrieve?version=2023-06-01)

client.Beta.Organization.Get(ctx) (\*[BetaOrganization](https://platform.claude.com/docs/en/api/go/beta/organization?version=2023-06-01), error)

GET/v1/organizations/me

Retrieve information about the organization associated with the authenticated API key.

##### Models



type BetaOrganization struct { Type: "organization"; ID; Name }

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

type BetaOrganizationRole string

One of the following:

const BetaOrganizationRoleAdmin [BetaOrganizationRole](https://platform.claude.com/docs/en/api/go/beta/organization?version=2023-06-01) = "admin"

const BetaOrganizationRoleBilling [BetaOrganizationRole](https://platform.claude.com/docs/en/api/go/beta/organization?version=2023-06-01) = "billing"

const BetaOrganizationRoleClaudeCodeUser [BetaOrganizationRole](https://platform.claude.com/docs/en/api/go/beta/organization?version=2023-06-01) = "claude\_code\_user"

const BetaOrganizationRoleDeveloper [BetaOrganizationRole](https://platform.claude.com/docs/en/api/go/beta/organization?version=2023-06-01) = "developer"

const BetaOrganizationRoleManaged [BetaOrganizationRole](https://platform.claude.com/docs/en/api/go/beta/organization?version=2023-06-01) = "managed"

const BetaOrganizationRoleMembershipAdmin [BetaOrganizationRole](https://platform.claude.com/docs/en/api/go/beta/organization?version=2023-06-01) = "membership\_admin"

const BetaOrganizationRoleOwner [BetaOrganizationRole](https://platform.claude.com/docs/en/api/go/beta/organization?version=2023-06-01) = "owner"

const BetaOrganizationRolePrimaryOwner [BetaOrganizationRole](https://platform.claude.com/docs/en/api/go/beta/organization?version=2023-06-01) = "primary\_owner"

const BetaOrganizationRoleUser [BetaOrganizationRole](https://platform.claude.com/docs/en/api/go/beta/organization?version=2023-06-01) = "user"

#### Organization[API Keys](https://platform.claude.com/docs/en/api/go/beta/organization/api_keys?version=2023-06-01)

##### [List API Keys](https://platform.claude.com/docs/en/api/go/beta/organization/api_keys/list?version=2023-06-01)

client.Beta.Organization.APIKeys.List(ctx, query) (\*Page[[BetaAPIKey](https://platform.claude.com/docs/en/api/go/beta/organization/api_keys?version=2023-06-01)], error)

GET/v1/organizations/api\_keys

##### [Retrieve API Key (Admin API)](https://platform.claude.com/docs/en/api/go/beta/organization/api_keys/retrieve?version=2023-06-01)

client.Beta.Organization.APIKeys.Get(ctx, apiKeyID) (\*[BetaAPIKey](https://platform.claude.com/docs/en/api/go/beta/organization/api_keys?version=2023-06-01), error)

GET/v1/organizations/api\_keys/{api\_key\_id}

Retrieve information about a single API key in your organization, looked up by its ID. This Admin API endpoint requires an Admin API key, is intended for programmatic key management, and never returns the key's secret value. To view or create your own API keys, go to [API keys](https://platform.claude.com/keys/api-keys) in the Claude Console.

##### [Update API Key](https://platform.claude.com/docs/en/api/go/beta/organization/api_keys/update?version=2023-06-01)

client.Beta.Organization.APIKeys.Update(ctx, apiKeyID, body) (\*[BetaAPIKey](https://platform.claude.com/docs/en/api/go/beta/organization/api_keys?version=2023-06-01), error)

POST/v1/organizations/api\_keys/{api\_key\_id}

#### Organization[External Keys](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys?version=2023-06-01)

##### [Create External Key](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys/create?version=2023-06-01)

client.Beta.Organization.ExternalKeys.New(ctx, body) (\*[BetaExternalKey](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys?version=2023-06-01), error)

POST/v1/organizations/external\_keys

Create an external key config owned by the caller's organization.

##### [List External Keys](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys/list?version=2023-06-01)

client.Beta.Organization.ExternalKeys.List(ctx, query) (\*PageCursor[[BetaExternalKey](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys?version=2023-06-01)], error)

GET/v1/organizations/external\_keys

List external key configs in the caller's organization.

##### [Get External Key](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys/retrieve?version=2023-06-01)

client.Beta.Organization.ExternalKeys.Get(ctx, externalKeyID) (\*[BetaExternalKey](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys?version=2023-06-01), error)

GET/v1/organizations/external\_keys/{external\_key\_id}

Retrieve a single external key config in the caller's organization by ID.

##### [Update External Key](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys/update?version=2023-06-01)

client.Beta.Organization.ExternalKeys.Update(ctx, externalKeyID, body) (\*[BetaExternalKey](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys?version=2023-06-01), error)

POST/v1/organizations/external\_keys/{external\_key\_id}

Partially update an external key config. Omitted fields are left unchanged.

##### [Delete External Key](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys/delete?version=2023-06-01)

client.Beta.Organization.ExternalKeys.Delete(ctx, externalKeyID) (\*[BetaOrganizationExternalKeyDeleteResponse](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys?version=2023-06-01), error)

DELETE/v1/organizations/external\_keys/{external\_key\_id}

Delete an external key config.

##### [Validate External Key](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys/validate?version=2023-06-01)

client.Beta.Organization.ExternalKeys.Validate(ctx, externalKeyID) (\*[BetaOrganizationExternalKeyValidateResponse](https://platform.claude.com/docs/en/api/go/beta/organization/external_keys?version=2023-06-01), error)

POST/v1/organizations/external\_keys/{external\_key\_id}/validate

Validate an external key config against the customer's KMS.

#### OrganizationFederation[Issuers](https://platform.claude.com/docs/en/api/go/beta/organization/federation/issuers?version=2023-06-01)

##### [Create Federation Issuer](https://platform.claude.com/docs/en/api/go/beta/organization/federation/issuers/create?version=2023-06-01)

client.Beta.Organization.Federation.Issuers.New(ctx, params) (\*[BetaFederationIssuer](https://platform.claude.com/docs/en/api/go/beta/organization/federation/issuers?version=2023-06-01), error)

POST/v1/organizations/federation\_issuers

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Issuers](https://platform.claude.com/docs/en/api/go/beta/organization/federation/issuers/list?version=2023-06-01)

client.Beta.Organization.Federation.Issuers.List(ctx, params) (\*PageCursor[[BetaFederationIssuer](https://platform.claude.com/docs/en/api/go/beta/organization/federation/issuers?version=2023-06-01)], error)

GET/v1/organizations/federation\_issuers

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Federation Issuer](https://platform.claude.com/docs/en/api/go/beta/organization/federation/issuers/retrieve?version=2023-06-01)

client.Beta.Organization.Federation.Issuers.Get(ctx, federationIssuerID, query) (\*[BetaFederationIssuer](https://platform.claude.com/docs/en/api/go/beta/organization/federation/issuers?version=2023-06-01), error)

GET/v1/organizations/federation\_issuers/{federation\_issuer\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Federation Issuer](https://platform.claude.com/docs/en/api/go/beta/organization/federation/issuers/update?version=2023-06-01)

client.Beta.Organization.Federation.Issuers.Update(ctx, federationIssuerID, params) (\*[BetaFederationIssuer](https://platform.claude.com/docs/en/api/go/beta/organization/federation/issuers?version=2023-06-01), error)

POST/v1/organizations/federation\_issuers/{federation\_issuer\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Federation Issuer](https://platform.claude.com/docs/en/api/go/beta/organization/federation/issuers/archive?version=2023-06-01)

client.Beta.Organization.Federation.Issuers.Archive(ctx, federationIssuerID, body) (\*[BetaFederationIssuer](https://platform.claude.com/docs/en/api/go/beta/organization/federation/issuers?version=2023-06-01), error)

POST/v1/organizations/federation\_issuers/{federation\_issuer\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### OrganizationFederation[Rules](https://platform.claude.com/docs/en/api/go/beta/organization/federation/rules?version=2023-06-01)

##### [Create Federation Rule](https://platform.claude.com/docs/en/api/go/beta/organization/federation/rules/create?version=2023-06-01)

client.Beta.Organization.Federation.Rules.New(ctx, params) (\*[BetaFederationRule](https://platform.claude.com/docs/en/api/go/beta/organization/federation/rules?version=2023-06-01), error)

POST/v1/organizations/federation\_rules

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Rules](https://platform.claude.com/docs/en/api/go/beta/organization/federation/rules/list?version=2023-06-01)

client.Beta.Organization.Federation.Rules.List(ctx, params) (\*PageCursor[[BetaFederationRule](https://platform.claude.com/docs/en/api/go/beta/organization/federation/rules?version=2023-06-01)], error)

GET/v1/organizations/federation\_rules

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Federation Rule](https://platform.claude.com/docs/en/api/go/beta/organization/federation/rules/retrieve?version=2023-06-01)

client.Beta.Organization.Federation.Rules.Get(ctx, federationRuleID, query) (\*[BetaFederationRule](https://platform.claude.com/docs/en/api/go/beta/organization/federation/rules?version=2023-06-01), error)

GET/v1/organizations/federation\_rules/{federation\_rule\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Federation Rule](https://platform.claude.com/docs/en/api/go/beta/organization/federation/rules/update?version=2023-06-01)

client.Beta.Organization.Federation.Rules.Update(ctx, federationRuleID, params) (\*[BetaFederationRule](https://platform.claude.com/docs/en/api/go/beta/organization/federation/rules?version=2023-06-01), error)

POST/v1/organizations/federation\_rules/{federation\_rule\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Federation Rule](https://platform.claude.com/docs/en/api/go/beta/organization/federation/rules/archive?version=2023-06-01)

client.Beta.Organization.Federation.Rules.Archive(ctx, federationRuleID, body) (\*[BetaFederationRule](https://platform.claude.com/docs/en/api/go/beta/organization/federation/rules?version=2023-06-01), error)

POST/v1/organizations/federation\_rules/{federation\_rule\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### OrganizationFederationRules[Workspaces](https://platform.claude.com/docs/en/api/go/beta/organization/federation/rules/workspaces?version=2023-06-01)

##### [Add Federation Rule Workspace](https://platform.claude.com/docs/en/api/go/beta/organization/federation/rules/workspaces/add?version=2023-06-01)

client.Beta.Organization.Federation.Rules.Workspaces.Add(ctx, federationRuleID, params) (\*[BetaFederationRuleWorkspace](https://platform.claude.com/docs/en/api/go/beta/organization/federation/rules?version=2023-06-01), error)

POST/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Rule Workspaces](https://platform.claude.com/docs/en/api/go/beta/organization/federation/rules/workspaces/list?version=2023-06-01)

client.Beta.Organization.Federation.Rules.Workspaces.List(ctx, federationRuleID, params) (\*PageCursor[[BetaFederationRuleWorkspace](https://platform.claude.com/docs/en/api/go/beta/organization/federation/rules?version=2023-06-01)], error)

GET/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Remove Federation Rule Workspace](https://platform.claude.com/docs/en/api/go/beta/organization/federation/rules/workspaces/remove?version=2023-06-01)

client.Beta.Organization.Federation.Rules.Workspaces.Remove(ctx, workspaceID, params) (\*[BetaOrganizationFederationRuleWorkspaceRemoveResponse](https://platform.claude.com/docs/en/api/go/beta/organization/federation/rules/workspaces?version=2023-06-01), error)

DELETE/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces/{workspace\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### Organization[Invites](https://platform.claude.com/docs/en/api/go/beta/organization/invites?version=2023-06-01)

##### [Create Invite](https://platform.claude.com/docs/en/api/go/beta/organization/invites/create?version=2023-06-01)

client.Beta.Organization.Invites.New(ctx, body) (\*[BetaOrganizationInvite](https://platform.claude.com/docs/en/api/go/beta/organization/invites?version=2023-06-01), error)

POST/v1/organizations/invites

Invite a user to join the organization by email.

##### [List Invites](https://platform.claude.com/docs/en/api/go/beta/organization/invites/list?version=2023-06-01)

client.Beta.Organization.Invites.List(ctx, query) (\*Page[[BetaOrganizationInvite](https://platform.claude.com/docs/en/api/go/beta/organization/invites?version=2023-06-01)], error)

GET/v1/organizations/invites

List the organization's invites.

##### [Get Invite](https://platform.claude.com/docs/en/api/go/beta/organization/invites/retrieve?version=2023-06-01)

client.Beta.Organization.Invites.Get(ctx, inviteID) (\*[BetaOrganizationInvite](https://platform.claude.com/docs/en/api/go/beta/organization/invites?version=2023-06-01), error)

GET/v1/organizations/invites/{invite\_id}

Retrieve an invite by ID.

##### [Delete Invite](https://platform.claude.com/docs/en/api/go/beta/organization/invites/delete?version=2023-06-01)

client.Beta.Organization.Invites.Delete(ctx, inviteID) (\*[BetaOrganizationInviteDeleteResponse](https://platform.claude.com/docs/en/api/go/beta/organization/invites?version=2023-06-01), error)

DELETE/v1/organizations/invites/{invite\_id}

Delete a pending invite.

#### Organization[Service Accounts](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts?version=2023-06-01)

##### [Create Service Account](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts/create?version=2023-06-01)

client.Beta.Organization.ServiceAccounts.New(ctx, params) (\*[BetaServiceAccount](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts?version=2023-06-01), error)

POST/v1/organizations/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Service Accounts](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts/list?version=2023-06-01)

client.Beta.Organization.ServiceAccounts.List(ctx, params) (\*PageCursor[[BetaServiceAccount](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts?version=2023-06-01)], error)

GET/v1/organizations/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Service Account](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts/retrieve?version=2023-06-01)

client.Beta.Organization.ServiceAccounts.Get(ctx, serviceAccountID, query) (\*[BetaServiceAccount](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts?version=2023-06-01), error)

GET/v1/organizations/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Service Account](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts/update?version=2023-06-01)

client.Beta.Organization.ServiceAccounts.Update(ctx, serviceAccountID, params) (\*[BetaServiceAccount](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts?version=2023-06-01), error)

POST/v1/organizations/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Service Account](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts/archive?version=2023-06-01)

client.Beta.Organization.ServiceAccounts.Archive(ctx, serviceAccountID, body) (\*[BetaServiceAccount](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts?version=2023-06-01), error)

POST/v1/organizations/service\_accounts/{service\_account\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### OrganizationService Accounts[Workspaces](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts/workspaces?version=2023-06-01)

##### [Add Workspace To Service Account](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts/workspaces/add?version=2023-06-01)

client.Beta.Organization.ServiceAccounts.Workspaces.Add(ctx, serviceAccountID, params) (\*[BetaServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts?version=2023-06-01), error)

POST/v1/organizations/service\_accounts/{service\_account\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Workspaces For Service Account](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts/workspaces/list?version=2023-06-01)

client.Beta.Organization.ServiceAccounts.Workspaces.List(ctx, serviceAccountID, params) (\*PageCursor[[BetaServiceAccountWorkspaceMember](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts?version=2023-06-01)], error)

GET/v1/organizations/service\_accounts/{service\_account\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Remove Workspace From Service Account](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts/workspaces/remove?version=2023-06-01)

client.Beta.Organization.ServiceAccounts.Workspaces.Remove(ctx, workspaceID, params) (\*[BetaOrganizationServiceAccountWorkspaceRemoveResponse](https://platform.claude.com/docs/en/api/go/beta/organization/service_accounts/workspaces?version=2023-06-01), error)

DELETE/v1/organizations/service\_accounts/{service\_account\_id}/workspaces/{workspace\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

#### Organization[Users](https://platform.claude.com/docs/en/api/go/beta/organization/users?version=2023-06-01)

##### [List Users](https://platform.claude.com/docs/en/api/go/beta/organization/users/list?version=2023-06-01)

client.Beta.Organization.Users.List(ctx, query) (\*Page[[BetaOrganizationUser](https://platform.claude.com/docs/en/api/go/beta/organization/users?version=2023-06-01)], error)

GET/v1/organizations/users

List the organization's members.

##### [Get User](https://platform.claude.com/docs/en/api/go/beta/organization/users/retrieve?version=2023-06-01)

client.Beta.Organization.Users.Get(ctx, userID) (\*[BetaOrganizationUser](https://platform.claude.com/docs/en/api/go/beta/organization/users?version=2023-06-01), error)

GET/v1/organizations/users/{user\_id}

Retrieve a member of the organization by user ID.

##### [Update User](https://platform.claude.com/docs/en/api/go/beta/organization/users/update?version=2023-06-01)

client.Beta.Organization.Users.Update(ctx, userID, body) (\*[BetaOrganizationUser](https://platform.claude.com/docs/en/api/go/beta/organization/users?version=2023-06-01), error)

POST/v1/organizations/users/{user\_id}

Update a member's organization role.

##### [Remove User](https://platform.claude.com/docs/en/api/go/beta/organization/users/remove?version=2023-06-01)

client.Beta.Organization.Users.Remove(ctx, userID) (\*[BetaOrganizationUserRemoveResponse](https://platform.claude.com/docs/en/api/go/beta/organization/users?version=2023-06-01), error)

DELETE/v1/organizations/users/{user\_id}

Remove a member from the organization.

#### Organization[Workspaces](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces?version=2023-06-01)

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

#### OrganizationWorkspaces[Rate Limits](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/rate_limits?version=2023-06-01)

##### [List Workspace Rate Limits](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/rate_limits/list?version=2023-06-01)

client.Beta.Organization.Workspaces.RateLimits.List(ctx, workspaceID, query) (\*PageCursor[[BetaWorkspaceRateLimit](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/rate_limits?version=2023-06-01)], error)

GET/v1/organizations/workspaces/{workspace\_id}/rate\_limits

List a workspace's rate limits.

##### [Set Workspace Rate Limits](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/rate_limits/update?version=2023-06-01)

client.Beta.Organization.Workspaces.RateLimits.Update(ctx, rateLimitID, params) (\*[BetaWorkspaceRateLimit](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/rate_limits?version=2023-06-01), error)

POST/v1/organizations/workspaces/{workspace\_id}/rate\_limits/{rate\_limit\_id}

Set or clear rate-limit overrides for one rate-limit group in a workspace.

#### OrganizationWorkspaces[Members](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/members?version=2023-06-01)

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

#### OrganizationWorkspaces[Service Accounts](https://platform.claude.com/docs/en/api/go/beta/organization/workspaces/service_accounts?version=2023-06-01)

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

#### Organization[Rate Limits](https://platform.claude.com/docs/en/api/go/beta/organization/rate_limits?version=2023-06-01)

##### [List Organization Rate Limits](https://platform.claude.com/docs/en/api/go/beta/organization/rate_limits/list?version=2023-06-01)

client.Beta.Organization.RateLimits.List(ctx, query) (\*PageCursor[[BetaOrganizationRateLimit](https://platform.claude.com/docs/en/api/go/beta/organization/rate_limits?version=2023-06-01)], error)

GET/v1/organizations/rate\_limits

List Messages API rate limits for your organization.

#### Organization[Compliance Settings](https://platform.claude.com/docs/en/api/go/beta/organization/compliance_settings?version=2023-06-01)

##### [Get Compliance Settings](https://platform.claude.com/docs/en/api/go/beta/organization/compliance_settings/retrieve?version=2023-06-01)

client.Beta.Organization.ComplianceSettings.Get(ctx) (\*[BetaComplianceSettings](https://platform.claude.com/docs/en/api/go/beta/organization/compliance_settings?version=2023-06-01), error)

GET/v1/organizations/compliance\_settings

Retrieve your organization's Compliance Settings.

##### [Update Compliance Settings](https://platform.claude.com/docs/en/api/go/beta/organization/compliance_settings/update?version=2023-06-01)

client.Beta.Organization.ComplianceSettings.Update(ctx, body) (\*[BetaComplianceSettings](https://platform.claude.com/docs/en/api/go/beta/organization/compliance_settings?version=2023-06-01), error)

POST/v1/organizations/compliance\_settings

Update your organization's Compliance Settings.

#### OrganizationAnalytics[Summaries](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/summaries?version=2023-06-01)

##### [Get Activity Summaries](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/summaries/list?version=2023-06-01)

client.Beta.Organization.Analytics.Summaries.List(ctx, query) (\*PageCursor[[BetaAnalyticsSingleDayActivitySummary](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/summaries

Get organization-wide activity summaries for a date range.

#### OrganizationAnalytics[Users](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/users?version=2023-06-01)

##### [List User Activity](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/users/list?version=2023-06-01)

client.Beta.Organization.Analytics.Users.List(ctx, query) (\*PageCursor[[BetaAnalyticsUserActivity](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/users

Get per-user activity for a given day, with cursor-based pagination.

#### OrganizationAnalyticsAppsChat[Projects](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/apps/chat/projects?version=2023-06-01)

##### [Get Chat Project Usage](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/apps/chat/projects/list?version=2023-06-01)

client.Beta.Organization.Analytics.Apps.Chat.Projects.List(ctx, query) (\*PageCursor[[BetaAnalyticsProjectActivity](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/apps/chat/projects

Get per-project activity for a given day, with cursor-based pagination.

#### OrganizationAnalytics[Connectors](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/connectors?version=2023-06-01)

##### [Get Connector Usage](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/connectors/list?version=2023-06-01)

client.Beta.Organization.Analytics.Connectors.List(ctx, query) (\*PageCursor[[BetaAnalyticsConnectorActivity](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/connectors

Get per-connector usage for a given day, with cursor-based pagination.

#### OrganizationAnalytics[Plugins](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/plugins?version=2023-06-01)

##### [Get Plugin Usage](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/plugins/list?version=2023-06-01)

client.Beta.Organization.Analytics.Plugins.List(ctx, query) (\*PageCursor[[BetaAnalyticsPluginActivity](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/plugins

Get per-plugin install + invocation usage for a given day, with pagination.

#### OrganizationAnalytics[Skills](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/skills?version=2023-06-01)

##### [Get Skill Usage](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/skills/list?version=2023-06-01)

client.Beta.Organization.Analytics.Skills.List(ctx, query) (\*PageCursor[[BetaAnalyticsSkillActivity](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/skills

Get per-skill usage for a given day, with cursor-based pagination.

#### OrganizationAnalytics[Artifacts](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/artifacts?version=2023-06-01)

##### [Get Artifact Activity](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/artifacts/list?version=2023-06-01)

client.Beta.Organization.Analytics.Artifacts.List(ctx, query) (\*PageCursor[[BetaAnalyticsArtifactActivity](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/artifacts

Get artifact-creation activity for a given day, broken out by MIME type.

#### OrganizationAnalytics[Usage Report](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/usage_report?version=2023-06-01)

##### [Get Token Usage Over Time](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/usage_report/list?version=2023-06-01)

client.Beta.Organization.Analytics.UsageReport.List(ctx, query) (\*ReportPageCursor[[BetaAnalyticsUsageReportTimeBucket](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/usage\_report

Get token usage over time across a date range.

#### OrganizationAnalytics[User Usage Report](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/user_usage_report?version=2023-06-01)

##### [Get Per-User Token Usage](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/user_usage_report/list?version=2023-06-01)

client.Beta.Organization.Analytics.UserUsageReport.List(ctx, query) (\*ReportPageCursor[[BetaAnalyticsUsageUsersItem](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/user\_usage\_report

Get per-user token usage across a date range.

#### OrganizationAnalytics[Cost Report](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/cost_report?version=2023-06-01)

##### [Get Cost Over Time](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/cost_report/list?version=2023-06-01)

client.Beta.Organization.Analytics.CostReport.List(ctx, query) (\*ReportPageCursor[[BetaAnalyticsCostReportTimeBucket](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/cost\_report

Get cost in USD over time across a date range.

#### OrganizationAnalytics[User Cost Report](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/user_cost_report?version=2023-06-01)

##### [Get Per-User Cost](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/user_cost_report/list?version=2023-06-01)

client.Beta.Organization.Analytics.UserCostReport.List(ctx, query) (\*ReportPageCursor[[BetaAnalyticsCostUsersItem](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/user\_cost\_report

Get per-user cost in USD across a date range.

#### Organization[Spend Limits](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01)

##### [Set Spend Limit](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/set?version=2023-06-01)

client.Beta.Organization.SpendLimits.Set(ctx, params) (\*[BetaSpendLimit](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01), error)

POST/v1/organizations/spend\_limits

Set a spend limit.

##### [Get Spend Limit](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/retrieve?version=2023-06-01)

client.Beta.Organization.SpendLimits.Get(ctx, spendLimitID) (\*[BetaSpendLimit](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01), error)

GET/v1/organizations/spend\_limits/{spend\_limit\_id}

Retrieve a spend limit by ID.

##### [Delete Spend Limit](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/delete?version=2023-06-01)

client.Beta.Organization.SpendLimits.Delete(ctx, spendLimitID) (\*[BetaOrganizationSpendLimitDeleteResponse](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01), error)

DELETE/v1/organizations/spend\_limits/{spend\_limit\_id}

Delete a spend limit.

##### [List Spend Limits](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/list?version=2023-06-01)

client.Beta.Organization.SpendLimits.List(ctx, params) (\*PageCursor[[BetaSpendLimit](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01)], error)

GET/v1/organizations/spend\_limits

Requires `anthropic-beta: spend-limit-reads-2026-09-26`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the organization's spend limits.

#### OrganizationSpend Limits[Effective](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/effective?version=2023-06-01)

##### [List Effective Spend Limits](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/effective/list?version=2023-06-01)

client.Beta.Organization.SpendLimits.Effective.List(ctx, query) (\*PageCursor[[BetaSpendSummary](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits?version=2023-06-01)], error)

GET/v1/organizations/spend\_limits/effective

List each member's effective spend limit and period-to-date spend.

#### OrganizationSpend Limits[Increase Requests](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01)

##### [List Spend Limit Increase Requests](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests/list?version=2023-06-01)

client.Beta.Organization.SpendLimits.IncreaseRequests.List(ctx, query) (\*PageCursor[[BetaSpendLimitIncreaseRequest](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01)], error)

GET/v1/organizations/spend\_limit\_increase\_requests

List spend limit increase requests, most recent first.

##### [Get Spend Limit Increase Request](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests/retrieve?version=2023-06-01)

client.Beta.Organization.SpendLimits.IncreaseRequests.Get(ctx, spendLimitIncreaseRequestID) (\*[BetaSpendLimitIncreaseRequest](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01), error)

GET/v1/organizations/spend\_limit\_increase\_requests/{spend\_limit\_increase\_request\_id}

Retrieve a spend limit increase request.

##### [Approve Spend Limit Increase Request](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests/approve?version=2023-06-01)

client.Beta.Organization.SpendLimits.IncreaseRequests.Approve(ctx, spendLimitIncreaseRequestID, body) (\*[BetaOrganizationSpendLimitIncreaseRequestApproveResponse](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01), error)

POST/v1/organizations/spend\_limit\_increase\_requests/{spend\_limit\_increase\_request\_id}/approve

Approve a pending spend limit increase request.

##### [Deny Spend Limit Increase Request](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests/deny?version=2023-06-01)

client.Beta.Organization.SpendLimits.IncreaseRequests.Deny(ctx, spendLimitIncreaseRequestID, body) (\*[BetaSpendLimitIncreaseRequest](https://platform.claude.com/docs/en/api/go/beta/organization/spend_limits/increase_requests?version=2023-06-01), error)

POST/v1/organizations/spend\_limit\_increase\_requests/{spend\_limit\_increase\_request\_id}/deny

Deny a pending spend limit increase request.

#### Organization[RBAC Groups](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups?version=2023-06-01)

##### [Create RBAC Group](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/create?version=2023-06-01)

client.Beta.Organization.RBACGroups.New(ctx, body) (\*[BetaRBACGroup](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups?version=2023-06-01), error)

POST/v1/organizations/rbac\_groups

Create an RBAC Group in the Claude Enterprise tenant. Groups created via the API have source type `"direct"`.

##### [List RBAC Groups](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/list?version=2023-06-01)

client.Beta.Organization.RBACGroups.List(ctx, query) (\*PageCursor[[BetaRBACGroup](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups?version=2023-06-01)], error)

GET/v1/organizations/rbac\_groups

List RBAC Groups in the Claude Enterprise tenant.

##### [Get RBAC Group](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/retrieve?version=2023-06-01)

client.Beta.Organization.RBACGroups.Get(ctx, rbacGroupID) (\*[BetaRBACGroup](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups?version=2023-06-01), error)

GET/v1/organizations/rbac\_groups/{rbac\_group\_id}

Retrieve an RBAC Group by ID.

##### [Update RBAC Group](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/update?version=2023-06-01)

client.Beta.Organization.RBACGroups.Update(ctx, rbacGroupID, body) (\*[BetaRBACGroup](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups?version=2023-06-01), error)

POST/v1/organizations/rbac\_groups/{rbac\_group\_id}

Update an RBAC Group's name. Groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API while an organization in the tenant uses SCIM provisioning.

##### [Delete RBAC Group](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/delete?version=2023-06-01)

client.Beta.Organization.RBACGroups.Delete(ctx, rbacGroupID) (\*[BetaOrganizationRBACGroupDeleteResponse](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups?version=2023-06-01), error)

DELETE/v1/organizations/rbac\_groups/{rbac\_group\_id}

Delete an RBAC Group. Groups provisioned by an identity provider (source type `"scim"`) cannot be deleted via the API while an organization in the tenant uses SCIM provisioning.

#### OrganizationRBAC Groups[Members](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members?version=2023-06-01)

##### [List RBAC Group Members](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members/list?version=2023-06-01)

client.Beta.Organization.RBACGroups.Members.List(ctx, rbacGroupID, query) (\*PageCursor[[BetaRBACGroupMember](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members?version=2023-06-01)], error)

GET/v1/organizations/rbac\_groups/{rbac\_group\_id}/members

List members of an RBAC Group.

##### [Add RBAC Group Member](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members/add?version=2023-06-01)

client.Beta.Organization.RBACGroups.Members.Add(ctx, rbacGroupID, body) (\*[BetaRBACGroupMember](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members?version=2023-06-01), error)

POST/v1/organizations/rbac\_groups/{rbac\_group\_id}/members

Add a User to an RBAC Group. Membership of groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API while an organization in the tenant uses SCIM provisioning.

##### [Remove RBAC Group Member](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members/remove?version=2023-06-01)

client.Beta.Organization.RBACGroups.Members.Remove(ctx, userID, body) (\*[BetaOrganizationRBACGroupMemberRemoveResponse](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_groups/members?version=2023-06-01), error)

DELETE/v1/organizations/rbac\_groups/{rbac\_group\_id}/members/{user\_id}

Remove a User from an RBAC Group. Membership of groups provisioned by an identity provider (source type `"scim"`) cannot be modified via the API while an organization in the tenant uses SCIM provisioning.

#### Organization[RBAC Roles](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_roles?version=2023-06-01)

##### [List RBAC Roles](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_roles/list?version=2023-06-01)

client.Beta.Organization.RBACRoles.List(ctx, query) (\*PageCursor[[BetaRBACRole](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_roles?version=2023-06-01)], error)

GET/v1/organizations/rbac\_roles

List RBAC Roles in the organization.

##### [Get RBAC Role](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_roles/retrieve?version=2023-06-01)

client.Beta.Organization.RBACRoles.Get(ctx, rbacRoleID) (\*[BetaRBACRole](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_roles?version=2023-06-01), error)

GET/v1/organizations/rbac\_roles/{rbac\_role\_id}

Retrieve an RBAC Role by ID.

#### OrganizationRBAC Roles[Permissions](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_roles/permissions?version=2023-06-01)

##### [List RBAC Role Permissions](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_roles/permissions/list?version=2023-06-01)

client.Beta.Organization.RBACRoles.Permissions.List(ctx, rbacRoleID, query) (\*PageCursor[[BetaRBACRolePermission](https://platform.claude.com/docs/en/api/go/beta/organization/rbac_roles/permissions?version=2023-06-01)], error)

GET/v1/organizations/rbac\_roles/{rbac\_role\_id}/permissions

List the permissions an RBAC Role grants.

#### Organization[Plugins](https://platform.claude.com/docs/en/api/go/beta/organization/plugins?version=2023-06-01)

##### [Create Plugin](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/create?version=2023-06-01)

client.Beta.Organization.Plugins.New(ctx, params) (\*[BetaPlugin](https://platform.claude.com/docs/en/api/go/beta/organization/plugins?version=2023-06-01), error)

POST/v1/organizations/plugins

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Create an organization-owned Plugin and its first version by uploading the
version's files.

##### [Get Plugin](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/retrieve?version=2023-06-01)

client.Beta.Organization.Plugins.Get(ctx, pluginID, params) (\*[BetaPlugin](https://platform.claude.com/docs/en/api/go/beta/organization/plugins?version=2023-06-01), error)

GET/v1/organizations/plugins/{plugin\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Retrieve a Plugin by ID.

##### [Update Plugin](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/update?version=2023-06-01)

client.Beta.Organization.Plugins.Update(ctx, pluginID, params) (\*[BetaPlugin](https://platform.claude.com/docs/en/api/go/beta/organization/plugins?version=2023-06-01), error)

POST/v1/organizations/plugins/{plugin\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Change which stored version of an organization-owned Plugin is served to members,
for example to roll back to an earlier one. This pins the served version: later
uploads are stored but no longer change what is served, and pinning cannot currently
be undone, here or in claude.ai.

##### [List Plugins](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/list?version=2023-06-01)

client.Beta.Organization.Plugins.List(ctx, params) (\*PageCursor[[BetaPlugin](https://platform.claude.com/docs/en/api/go/beta/organization/plugins?version=2023-06-01)], error)

GET/v1/organizations/plugins

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the Plugins created under the organization, newest first: those in the
organization's own plugin marketplaces and those in members' personal plugin
marketplaces.

##### [Delete Plugin](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/delete?version=2023-06-01)

client.Beta.Organization.Plugins.Delete(ctx, pluginID, body) (\*[BetaDeletedPlugin](https://platform.claude.com/docs/en/api/go/beta/organization/plugins?version=2023-06-01), error)

DELETE/v1/organizations/plugins/{plugin\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Permanently delete a Plugin and every version it holds, exactly as when an
administrator deletes it in claude.ai. The Plugin may belong to the organization or
to a member, including a member who has since left the organization.

#### OrganizationPlugins[Versions](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/versions?version=2023-06-01)

##### [Create Plugin Version](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/versions/create?version=2023-06-01)

client.Beta.Organization.Plugins.Versions.New(ctx, pluginID, params) (\*[BetaPluginVersion](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/versions?version=2023-06-01), error)

POST/v1/organizations/plugins/{plugin\_id}/versions

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Add a version to an organization-owned Plugin by uploading the new version's
files; it becomes the version served to members unless the Plugin's served version
has been pinned.

##### [List Plugin Versions](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/versions/list?version=2023-06-01)

client.Beta.Organization.Plugins.Versions.List(ctx, pluginID, params) (\*PageCursor[[BetaPluginVersion](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/versions?version=2023-06-01)], error)

GET/v1/organizations/plugins/{plugin\_id}/versions

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List a Plugin's versions, newest first.

##### [Get Plugin Version](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/versions/retrieve?version=2023-06-01)

client.Beta.Organization.Plugins.Versions.Get(ctx, version, params) (\*[BetaPluginVersion](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/versions?version=2023-06-01), error)

GET/v1/organizations/plugins/{plugin\_id}/versions/{version}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Retrieve one version of a Plugin by its ID, or the Plugin's newest version.

##### [Download Plugin Version Archive](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/versions/download?version=2023-06-01)

client.Beta.Organization.Plugins.Versions.Download(ctx, version, params) (\*Response, error)

GET/v1/organizations/plugins/{plugin\_id}/versions/{version}/content

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Download one version's `.zip` archive, exactly as stored. Each download of a
Plugin from a member's personal plugin marketplace is recorded on the Compliance API
activity feed.

#### OrganizationPlugins[Installation Settings](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/installation_settings?version=2023-06-01)

##### [List Plugin Installation Settings](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/installation_settings/list?version=2023-06-01)

client.Beta.Organization.Plugins.InstallationSettings.List(ctx, pluginID, params) (\*PageCursor[[BetaPluginInstallationSetting](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/installation_settings?version=2023-06-01)], error)

GET/v1/organizations/plugins/{plugin\_id}/installation\_settings

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List an organization-owned Plugin's installation settings, which say which
members it is for, most recently created first.

##### [Set Plugin Installation Setting](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/installation_settings/set?version=2023-06-01)

client.Beta.Organization.Plugins.InstallationSettings.Set(ctx, target, params) (\*[BetaPluginInstallationSetting](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/installation_settings?version=2023-06-01), error)

POST/v1/organizations/plugins/{plugin\_id}/installation\_settings/{target}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Set or change an organization-owned Plugin's installation setting for the whole
organization or for one RBAC Group.

##### [Remove Plugin Installation Setting](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/installation_settings/remove?version=2023-06-01)

client.Beta.Organization.Plugins.InstallationSettings.Remove(ctx, target, params) (\*[BetaDeletedPluginInstallationSetting](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/installation_settings?version=2023-06-01), error)

DELETE/v1/organizations/plugins/{plugin\_id}/installation\_settings/{target}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Remove an organization-owned Plugin's own installation setting for the whole
organization or for one RBAC Group.

#### OrganizationPlugins[Shares](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/shares?version=2023-06-01)

##### [List Plugin Shares](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/shares/list?version=2023-06-01)

client.Beta.Organization.Plugins.Shares.List(ctx, pluginID, params) (\*PageCursor[[BetaPluginShare](https://platform.claude.com/docs/en/api/go/beta/organization/plugins/shares?version=2023-06-01)], error)

GET/v1/organizations/plugins/{plugin\_id}/shares

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the shares the owner of a member-owned Plugin has given — to every member of
the organization, to an RBAC Group, or to one member — most recently granted first.

#### Organization[Plugin Marketplaces](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces?version=2023-06-01)

##### [List Plugin Marketplaces](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces/list?version=2023-06-01)

client.Beta.Organization.PluginMarketplaces.List(ctx, params) (\*PageCursor[[BetaPluginMarketplace](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces?version=2023-06-01)], error)

GET/v1/organizations/plugin\_marketplaces

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the plugin marketplaces Plugins live in, newest first: the organization's own
and its members' personal ones.

##### [Get Plugin Marketplace](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces/retrieve?version=2023-06-01)

client.Beta.Organization.PluginMarketplaces.Get(ctx, marketplaceID, params) (\*[BetaPluginMarketplace](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces?version=2023-06-01), error)

GET/v1/organizations/plugin\_marketplaces/{marketplace\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Retrieve a plugin marketplace by ID.

##### [Update Plugin Marketplace](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces/update?version=2023-06-01)

client.Beta.Organization.PluginMarketplaces.Update(ctx, marketplaceID, params) (\*[BetaPluginMarketplace](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces?version=2023-06-01), error)

POST/v1/organizations/plugin\_marketplaces/{marketplace\_id}

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Set the default installation setting of one of the organization's own plugin
marketplaces. Every Plugin in it without a setting of its own gets this default as
its organization-wide setting, including Plugins added later.

##### [Validate Plugin Marketplace Repository](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces/validate_repository?version=2023-06-01)

client.Beta.Organization.PluginMarketplaces.ValidateRepository(ctx, params) (\*[BetaPluginMarketplaceValidationReport](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces?version=2023-06-01), error)

POST/v1/organizations/plugin\_marketplaces/validate\_repository

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Check whether a plugin marketplace held in a public GitHub repository would
synchronize into claude.ai, without connecting or storing it.

##### [Validate Plugin Marketplace Archive](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces/validate_archive?version=2023-06-01)

client.Beta.Organization.PluginMarketplaces.ValidateArchive(ctx, params) (\*[BetaPluginMarketplaceValidationReport](https://platform.claude.com/docs/en/api/go/beta/organization/plugin_marketplaces?version=2023-06-01), error)

POST/v1/organizations/plugin\_marketplaces/validate\_archive

Requires `anthropic-beta: ce-plugins-2026-09-01`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Check whether a plugin marketplace, uploaded as a `.zip` of the marketplace
directory, would synchronize into claude.ai, without connecting or storing it.

#### Organization[Telemetry Destinations](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations?version=2023-06-01)

##### [Create a Telemetry Destination](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations/create?version=2023-06-01)

client.Beta.Organization.TelemetryDestinations.New(ctx, params) (\*[BetaTelemetryDestination](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations?version=2023-06-01), error)

POST/v1/organizations/telemetry\_destinations

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Register an OpenTelemetry destination for the organization.

##### [List Telemetry Destinations](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations/list?version=2023-06-01)

client.Beta.Organization.TelemetryDestinations.List(ctx, params) (\*PageCursor[[BetaTelemetryDestination](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations?version=2023-06-01)], error)

GET/v1/organizations/telemetry\_destinations

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the organization's destinations, newest first, optionally only those that cover given workspaces.

##### [Retrieve a Telemetry Destination](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations/retrieve?version=2023-06-01)

client.Beta.Organization.TelemetryDestinations.Get(ctx, destinationID, query) (\*[BetaTelemetryDestination](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations?version=2023-06-01), error)

GET/v1/organizations/telemetry\_destinations/{destination\_id}

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Read a destination's configuration, state, and most recent delivery results.

##### [Update a Telemetry Destination](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations/update?version=2023-06-01)

client.Beta.Organization.TelemetryDestinations.Update(ctx, destinationID, params) (\*[BetaTelemetryDestination](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations?version=2023-06-01), error)

POST/v1/organizations/telemetry\_destinations/{destination\_id}

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Change a telemetry destination's settings, its state, or which workspaces it covers.

##### [Delete a Telemetry Destination](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations/delete?version=2023-06-01)

client.Beta.Organization.TelemetryDestinations.Delete(ctx, destinationID, body) (\*[BetaDeletedTelemetryDestination](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations?version=2023-06-01), error)

DELETE/v1/organizations/telemetry\_destinations/{destination\_id}

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Delete a destination and its workspace list.

##### [Test a Telemetry Destination](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations/test?version=2023-06-01)

client.Beta.Organization.TelemetryDestinations.Test(ctx, destinationID, body) (\*[BetaTelemetryDestinationTestResponse](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations?version=2023-06-01), error)

POST/v1/organizations/telemetry\_destinations/{destination\_id}/test

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Send one test span, named `anthropic.test`, to the destination with its registered headers, once and without retries, and report the destination's answer. The response is 200 whether or not the destination answered with a 2xx status: its `result` has the type `success`, or the type `failure` and the reason in `error`. The destination's configuration, `state` and `delivery_health` do not change. A disabled destination can be tested too. Wait 10 seconds between tests of one destination; a request that comes sooner may be answered with status 429.

#### OrganizationTelemetry Destinations[Workspaces](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations/workspaces?version=2023-06-01)

##### [List Telemetry Destination Workspaces](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations/workspaces/list?version=2023-06-01)

client.Beta.Organization.TelemetryDestinations.Workspaces.List(ctx, destinationID, params) (\*PageCursor[[BetaTelemetryDestinationWorkspace](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations/workspaces?version=2023-06-01)], error)

GET/v1/organizations/telemetry\_destinations/{destination\_id}/workspaces

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the workspaces on a destination's workspace list, newest entry first.

##### [Add a Telemetry Destination Workspace](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations/workspaces/add?version=2023-06-01)

client.Beta.Organization.TelemetryDestinations.Workspaces.Add(ctx, workspaceID, params) (\*[BetaTelemetryDestinationWorkspace](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations/workspaces?version=2023-06-01), error)

POST/v1/organizations/telemetry\_destinations/{destination\_id}/workspaces/{workspace\_id}

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Add one workspace to a destination's workspace list.

##### [Remove a Telemetry Destination Workspace](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations/workspaces/remove?version=2023-06-01)

client.Beta.Organization.TelemetryDestinations.Workspaces.Remove(ctx, workspaceID, params) (\*[BetaDeletedTelemetryDestinationWorkspace](https://platform.claude.com/docs/en/api/go/beta/organization/telemetry_destinations/workspaces?version=2023-06-01), error)

DELETE/v1/organizations/telemetry\_destinations/{destination\_id}/workspaces/{workspace\_id}

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Remove one workspace from a destination's workspace list.

#### Organization[Webhooks](https://platform.claude.com/docs/en/api/go/beta/organization/webhooks?version=2023-06-01)

##### [Create Organization Webhook Endpoint](https://platform.claude.com/docs/en/api/go/beta/organization/webhooks/create?version=2023-06-01)

client.Beta.Organization.Webhooks.New(ctx, params) (\*[BetaNewOrganizationWebhookEndpoint](https://platform.claude.com/docs/en/api/go/beta/organization/webhooks?version=2023-06-01), error)

POST/v1/organizations/webhooks

Requires `anthropic-beta: webhooks-2026-10-07`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Create an organization webhook endpoint.

##### [List Organization Webhook Endpoints](https://platform.claude.com/docs/en/api/go/beta/organization/webhooks/list?version=2023-06-01)

client.Beta.Organization.Webhooks.List(ctx, params) (\*Page[[BetaOrganizationWebhookEndpoint](https://platform.claude.com/docs/en/api/go/beta/organization/webhooks?version=2023-06-01)], error)

GET/v1/organizations/webhooks

Requires `anthropic-beta: webhooks-2026-10-07`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

List the organization's webhook endpoints.

##### [Get Organization Webhook Endpoint](https://platform.claude.com/docs/en/api/go/beta/organization/webhooks/retrieve?version=2023-06-01)

client.Beta.Organization.Webhooks.Get(ctx, webhookEndpointID, query) (\*[BetaOrganizationWebhookEndpoint](https://platform.claude.com/docs/en/api/go/beta/organization/webhooks?version=2023-06-01), error)

GET/v1/organizations/webhooks/{webhook\_endpoint\_id}

Requires `anthropic-beta: webhooks-2026-10-07`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Retrieve an organization webhook endpoint by ID.

##### [Update Organization Webhook Endpoint](https://platform.claude.com/docs/en/api/go/beta/organization/webhooks/update?version=2023-06-01)

client.Beta.Organization.Webhooks.Update(ctx, webhookEndpointID, params) (\*[BetaOrganizationWebhookEndpoint](https://platform.claude.com/docs/en/api/go/beta/organization/webhooks?version=2023-06-01), error)

POST/v1/organizations/webhooks/{webhook\_endpoint\_id}

Requires `anthropic-beta: webhooks-2026-10-07`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Update an organization webhook endpoint. Only the fields you send are changed.

##### [Delete Organization Webhook Endpoint](https://platform.claude.com/docs/en/api/go/beta/organization/webhooks/delete?version=2023-06-01)

client.Beta.Organization.Webhooks.Delete(ctx, webhookEndpointID, body) (\*[BetaDeletedOrganizationWebhookEndpoint](https://platform.claude.com/docs/en/api/go/beta/organization/webhooks?version=2023-06-01), error)

DELETE/v1/organizations/webhooks/{webhook\_endpoint\_id}

Requires `anthropic-beta: webhooks-2026-10-07`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Delete an organization webhook endpoint.

##### [Regenerate Organization Webhook Endpoint Signing Secret](https://platform.claude.com/docs/en/api/go/beta/organization/webhooks/regenerate_signing_secret?version=2023-06-01)

client.Beta.Organization.Webhooks.RegenerateSigningSecret(ctx, webhookEndpointID, body) (\*[BetaOrganizationWebhookEndpointSigningSecret](https://platform.claude.com/docs/en/api/go/beta/organization/webhooks?version=2023-06-01), error)

POST/v1/organizations/webhooks/{webhook\_endpoint\_id}/regenerate\_signing\_secret

Requires `anthropic-beta: webhooks-2026-10-07`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

Replace an organization webhook endpoint's signing secret. The old secret stops
working immediately. The new secret is returned only in this response.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
