# Workspaces

API versionAPI version: 2023-06-01

LanguageLanguage: cURL

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/federation/rules/workspaces).

##### Endpoints

##### [Add Federation Rule Workspace](https://platform.claude.com/docs/en/api/http/beta/organization/federation/rules/workspaces/add?version=2023-06-01)

POST/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [List Federation Rule Workspaces](https://platform.claude.com/docs/en/api/http/beta/organization/federation/rules/workspaces/list?version=2023-06-01)

GET/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### [Remove Federation Rule Workspace](https://platform.claude.com/docs/en/api/http/beta/organization/federation/rules/workspaces/remove?version=2023-06-01)

DELETE/v1/organizations/federation\_rules/{federation\_rule\_id}/workspaces/{workspace\_id}

**Requires an OAuth access token with the `org:admin` scope**, from `ant auth login --scope org:admin` or a workload identity federation rule; Admin API keys are not accepted. See [Manage WIF with the Admin API](https://platform.claude.com/docs/en/manage-claude/wif-admin-api).

##### Models



WorkspaceRemoveResponse object{ type: "federation\_rule\_workspace\_deleted", federation\_rule\_id, workspace\_id }



type: "federation\_rule\_workspace\_deleted"

defaultfederation\_rule\_workspace\_deleted

federation\_rule\_id: string

Tagged ID of the federation rule.

workspace\_id: string

Tagged ID of the workspace named in the delete request. Removal is idempotent.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Ffederation%2Frules%2Fworkspaces+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
