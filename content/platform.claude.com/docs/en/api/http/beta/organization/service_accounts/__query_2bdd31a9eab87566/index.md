# Service Accounts

API versionAPI version: 2023-06-01

LanguageLanguage: cURL

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts).

##### Endpoints

##### [Create Service Account](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts/create?version=2023-06-01)

POST/v1/organizations/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Service Accounts](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts/list?version=2023-06-01)

GET/v1/organizations/service\_accounts

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Get Service Account](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts/retrieve?version=2023-06-01)

GET/v1/organizations/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Update Service Account](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts/update?version=2023-06-01)

POST/v1/organizations/service\_accounts/{service\_account\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Archive Service Account](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts/archive?version=2023-06-01)

POST/v1/organizations/service\_accounts/{service\_account\_id}/archive

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### Models



BetaServiceAccount object{ type: "service\_account", id, archived\_at, 8 more }

Named non-human identity within the caller's organization.

A service account is a pure identity: name + org. Authorization lives on
whatever references it (federation rules).



type: "service\_account"

defaultservice\_account

id: string

Tagged ID of the service account.



archived\_at: string or null

If set, this service account is archived.

formatdate-time

archived\_by\_actor\_id: string or null

Tagged ID (`user_`/`svac_`) of the actor that archived this service account.



created\_at: string

When this service account was created.

formatdate-time

created\_by\_actor\_id: string or null

Tagged ID (`user_`/`svac_`) of the actor that created this service account.

description: string or null

Optional free-text description.

name: string

Admin-chosen slug identifier.



organization\_role: "admin" or "developer"

Org-level role. A federation rule may only be created or retargeted to grant `org:admin` scope when this is `admin`. A rule granting `org:admin` whose target is later demoted to `developer` is rejected at token exchange. Rules granting `org:admin` are managed in the Console.

One of the following:

"admin"

"developer"



updated\_at: string

When this service account was last updated.

formatdate-time

updated\_by\_actor\_id: string or null

Tagged ID (`user_`/`svac_`) of the actor that last updated this service account.



BetaServiceAccountWorkspaceMember object{ type: "service\_account\_workspace\_member", created\_by\_actor\_id, implicit, 3 more }



type: "service\_account\_workspace\_member"

defaultservice\_account\_workspace\_member

created\_by\_actor\_id: string or null

Tagged ID (`user_...`/`svac_...`) of the actor who created this membership.

implicit: boolean or null

True when this is the implicit default-workspace membership every service account has when no explicit membership exists. Implicit memberships have role `workspace_user` and cannot be removed.

service\_account\_id: string

Tagged service account ID (`svac_...`).

workspace\_id: string

Tagged workspace ID (`wrkspc_...`).



workspace\_role: [BetaWorkspaceRole](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces?version=2023-06-01)

Role of the service account in this workspace. Service accounts cannot hold the `workspace_billing` role.

One of the following:

"workspace\_admin"

"workspace\_billing"

"workspace\_developer"

"workspace\_restricted\_developer"

"workspace\_user"

#### Service Accounts[Workspaces](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts/workspaces?version=2023-06-01)

##### [Add Workspace To Service Account](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts/workspaces/add?version=2023-06-01)

POST/v1/organizations/service\_accounts/{service\_account\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Workspaces For Service Account](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts/workspaces/list?version=2023-06-01)

GET/v1/organizations/service\_accounts/{service\_account\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Remove Workspace From Service Account](https://platform.claude.com/docs/en/api/http/beta/organization/service_accounts/workspaces/remove?version=2023-06-01)

DELETE/v1/organizations/service\_accounts/{service\_account\_id}/workspaces/{workspace\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fservice_accounts+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
