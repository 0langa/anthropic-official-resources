# Add Workspace To Service Account

POST/v1/organizations/service\_accounts/{service\_account\_id}/workspaces

API versionAPI version: 2023-06-01

StabilityStability: Stable

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/organization/service_accounts/workspaces/add).

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

Add a service account to a workspace with the given `workspace_role`.

Mirror of `POST /workspaces/{workspace_id}/service_accounts`, addressed
from the service-account side; both create the same membership. If the
service account is already an explicit member of the workspace, its
`workspace_role` is replaced with the value supplied here. Archived
workspaces return 400. Archived service accounts cannot be added and are
rejected.

##### Path parameters

service\_account\_id: string

ID of the service account.

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).

##### Body

workspace\_id: string

Tagged workspace ID to add the service account to.



workspace\_role: [NoBillingWorkspaceRole](https://platform.claude.com/docs/en/api/http/organization/workspaces?version=2023-06-01)

Role to assign to the service account in this workspace.

One of the following:

"workspace\_admin"

"workspace\_developer"

"workspace\_restricted\_developer"

"workspace\_user"

##### Returns



ServiceAccountWorkspaceMember object{ type: "service\_account\_workspace\_member", created\_by\_actor\_id, implicit, 3 more }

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

workspace\_role: [WorkspaceRole](https://platform.claude.com/docs/en/api/http/organization/workspaces?version=2023-06-01)

Role of the service account in this workspace. Service accounts cannot hold the `workspace_billing` role.

One of the following:

"workspace\_admin"

"workspace\_billing"

"workspace\_developer"

"workspace\_restricted\_developer"

"workspace\_user"

Add Workspace To Service Account

cURL

```
curl https://api.anthropic.com/v1/organizations/service_accounts/$SERVICE_ACCOUNT_ID/workspaces \
    -H 'Content-Type: application/json' \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY" \
    -d '{
          "workspace_id": "workspace_id",
          "workspace_role": "workspace_admin"
        }'
```

Response 200



```
{
  "created_by_actor_id": "created_by_actor_id",
  "implicit": true,
  "service_account_id": "service_account_id",
  "type": "service_account_workspace_member",
  "workspace_id": "workspace_id",
  "workspace_role": "workspace_admin"
}
```

##### Response examples

Response 200



```
{
  "created_by_actor_id": "created_by_actor_id",
  "implicit": true,
  "service_account_id": "service_account_id",
  "type": "service_account_workspace_member",
  "workspace_id": "workspace_id",
  "workspace_role": "workspace_admin"
}
```

Add Workspace To Service Account/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Forganization%2Fservice_accounts%2Fworkspaces%2Fadd+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
