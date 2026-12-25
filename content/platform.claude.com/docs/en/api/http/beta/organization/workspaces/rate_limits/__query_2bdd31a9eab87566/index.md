# Rate Limits

API versionAPI version: 2023-06-01

LanguageLanguage: cURL

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/rate_limits).

##### Endpoints

##### [List Workspace Rate Limits](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/rate_limits/list?version=2023-06-01)

GET/v1/organizations/workspaces/{workspace\_id}/rate\_limits

List a workspace's rate limits.

##### [Set Workspace Rate Limits](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/rate_limits/update?version=2023-06-01)

POST/v1/organizations/workspaces/{workspace\_id}/rate\_limits/{rate\_limit\_id}

Set or clear rate-limit overrides for one rate-limit group in a workspace.

##### Models



BetaWorkspaceRateLimit object{ type: "workspace\_rate\_limit", group, group\_type, 4 more }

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



BetaWorkspaceRateLimitOrganizationSource object{ type: "organization" }



type: "organization"

Always `organization`: no workspace-level override is stored, so the organization's value applies.

defaultorganization



BetaWorkspaceRateLimitType = "fast\_itpmca" or "fast\_otpm" or "input\_tokens\_per\_minute" or 6 more

Rate limiter type.

One of the following:

"fast\_itpmca"

"fast\_otpm"

"input\_tokens\_per\_minute"

"input\_tokens\_per\_minute\_cache\_aware"

"output\_tokens\_per\_minute"

"requests\_per\_minute"

"tokens\_per\_day"

"tokens\_per\_minute"

"tool\_uses\_per\_second"



BetaWorkspaceRateLimitUpdateValue object{ type, value }



type: [BetaWorkspaceRateLimitType](https://platform.claude.com/docs/en/api/http/beta/organization/workspaces/rate_limits?version=2023-06-01)

Rate limiter type.

One of the following:

"fast\_itpmca"

"fast\_otpm"

"input\_tokens\_per\_minute"

"input\_tokens\_per\_minute\_cache\_aware"

"output\_tokens\_per\_minute"

"requests\_per\_minute"

"tokens\_per\_day"

"tokens\_per\_minute"

"tool\_uses\_per\_second"



value: number or null

New limit value. Set to null to clear the workspace override and fall back to the organization limit.

minimum0

maximum9007199254740991



BetaWorkspaceRateLimitValue object{ type, org\_limit, source, value }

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



BetaWorkspaceRateLimitWorkspaceSource object{ type: "workspace" }



type: "workspace"

Always `workspace`: a workspace-level override is stored.

defaultworkspace

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Fworkspaces%2Frate_limits+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
