# List Workspace Rate Limits

List a workspace's rate limits.

GET/v1/organizations/workspaces/{workspace\_id}/rate\_limits

API versionAPI version: 2023-06-01

StabilityStability: Beta

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/rate_limits/list).

List a workspace's rate limits.

By default, returns only the groups and limiter types that have a
workspace-level override. With `include_inherited=true`, returns every
group with organization-level limits the workspace can see, listing for
each the values it inherits from the organization as well as its own
overrides. Each value's `source` says which it is.

When `limit` is omitted, every matching entry is returned in a single
page; when `limit` truncates the result, follow `next_page` to fetch
the remaining entries.

##### Path parameters

workspace\_id: string

The ID of the workspace.

##### Query parameters



group\_type: optional "batch" or "files" or "model\_group" or 3 more

Filter by group type.

One of the following:

"batch"

"files"

"model\_group"

"skills"

"token\_count"

"web\_search"



include\_inherited: optional boolean

Also list the limiter values the workspace inherits from the organization, including groups with no workspace-level override.

defaultfalse



limit: optional number

Maximum number of items to return per page. Ranges from `1` to `1000`.

When omitted, every remaining entry is returned in a single page and `next_page` is `null`.

minimum1

maximum1000

page: optional string

Opaque cursor from a previous response's `next_page`.

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).

##### Returns



data: array of [BetaWorkspaceRateLimit](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/rate_limits?version=2023-06-01) { type: "workspace\_rate\_limit", group, group\_type, 4 more }

Rate-limit entries for the workspace: one per group with at least one override, or, with `include_inherited` set to `true`, one per group the workspace can see that has organization-level limits.



type: "workspace\_rate\_limit"

Object type. Always `workspace_rate_limit` for workspace rate-limit entries.

defaultworkspace\_rate\_limit



group: [BetaOrganizationRateLimitModelGroup](https://platform.claude.com/docs/en/api/http/beta/organization/rate_limits?version=2023-06-01) or [BetaOrganizationRateLimitBatchGroup](https://platform.claude.com/docs/en/api/http/beta/organization/rate_limits?version=2023-06-01) or [BetaOrganizationRateLimitTokenCountGroup](https://platform.claude.com/docs/en/api/http/beta/organization/rate_limits?version=2023-06-01) or 3 more

The rate-limit group this entry's limits apply to. Its `type` equals `group_type`.

One of the following:



BetaOrganizationRateLimitModelGroup object{ type: "model\_group", id, display\_name }



type: "model\_group"

Always `model_group`: a family of models.

defaultmodel\_group

id: string

Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

display\_name: string

Human-readable name of the model group (for example, `Claude Sonnet 4.x`). For display only; it may change.



BetaOrganizationRateLimitBatchGroup object{ type: "batch", id }



type: "batch"

Always `batch`: the Message Batches API.

defaultbatch

id: string

Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.



BetaOrganizationRateLimitTokenCountGroup object{ type: "token\_count", id }



type: "token\_count"

Always `token_count`: the Token Count API.

defaulttoken\_count

id: string

Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.



BetaOrganizationRateLimitFilesGroup object{ type: "files", id }



type: "files"

Always `files`: the Files API.

defaultfiles

id: string

Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.



BetaOrganizationRateLimitSkillsGroup object{ type: "skills", id }



type: "skills"

Always `skills`: the Skills API.

defaultskills

id: string

Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.



BetaOrganizationRateLimitWebSearchGroup object{ type: "web\_search", id }



type: "web\_search"

Always `web_search`: the Messages API web search tool.

defaultweb\_search

id: string

Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.



limits: array of [BetaWorkspaceRateLimitValue](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/rate_limits?version=2023-06-01) { type, org\_limit, source, value }

The workspace's limiter values for this group. By default only the limiter types with a workspace-level override are listed. With `include_inherited` set to `true`, the limiter types the workspace inherits from the organization are listed too, each marked by `source`.

type: string

The limiter type (for example, `requests_per_minute` or `input_tokens_per_minute`).

org\_limit: number or null

The organization-level value for the same limiter type, for reference. `null` when the organization has no limit configured for this limiter type.



source: [BetaWorkspaceRateLimitWorkspaceSource](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/rate_limits?version=2023-06-01) or [BetaWorkspaceRateLimitOrganizationSource](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/rate_limits?version=2023-06-01)

Where `value` comes from. `organization` values are listed only when `include_inherited` is `true`, and then `value` equals `org_limit`.

One of the following:



BetaWorkspaceRateLimitWorkspaceSource object{ type: "workspace" }



type: "workspace"

Always `workspace`: a workspace-level override is stored.

defaultworkspace



BetaWorkspaceRateLimitOrganizationSource object{ type: "organization" }



type: "organization"

Always `organization`: no workspace-level override is stored, so the organization's value applies.

defaultorganization

value: number

The workspace's value for this limiter type: the workspace-level override when `source.type` is `workspace`, otherwise the organization's value.

models: array of string or null

Model names this entry's limits apply to, including aliases. `null` when `group_type` is not `"model_group"`.

rate\_limit\_id: string

The `id` of the organization's RateLimit entry this entry applies to.

workspace\_id: string

ID of the Workspace this entry applies to.



group\_type: "batch" or "files" or "model\_group" or 3 more⁠Deprecated

Deprecated: use `group.type` instead. The kind of rate-limit group this entry represents. `model_group` entries apply to a family of models (listed in `models`); other values apply to an API-surface category and have `models` set to `null`. Always equal to `group.type`.

Use `group.type` instead. `group_type` is still returned and always equals `group.type`.

One of the following:

"batch"

"files"

"model\_group"

"skills"

"token\_count"

"web\_search"

next\_page: string or null

Opaque cursor for the next page of results, or `null` when no entries remain beyond this response.

List Workspace Rate Limits

cURL

```
curl https://api.anthropic.com/v1/organizations/workspaces/$WORKSPACE_ID/rate_limits \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY"
```

Response 200



```
{
  "data": [
    {
      "group": {
        "id": "id",
        "display_name": "display_name",
        "type": "model_group"
      },
      "group_type": "batch",
      "limits": [
        {
          "org_limit": 0,
          "source": {
            "type": "workspace"
          },
          "type": "type",
          "value": 0
        }
      ],
      "models": [
        "string"
      ],
      "rate_limit_id": "rate_limit_id",
      "type": "workspace_rate_limit",
      "workspace_id": "workspace_id"
    }
  ],
  "next_page": "next_page"
}
```

##### Response examples

Response 200



```
{
  "data": [
    {
      "group": {
        "id": "id",
        "display_name": "display_name",
        "type": "model_group"
      },
      "group_type": "batch",
      "limits": [
        {
          "org_limit": 0,
          "source": {
            "type": "workspace"
          },
          "type": "type",
          "value": 0
        }
      ],
      "models": [
        "string"
      ],
      "rate_limit_id": "rate_limit_id",
      "type": "workspace_rate_limit",
      "workspace_id": "workspace_id"
    }
  ],
  "next_page": "next_page"
}
```

List Workspace Rate Limits/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fworkspaces%2Frate_limits%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
