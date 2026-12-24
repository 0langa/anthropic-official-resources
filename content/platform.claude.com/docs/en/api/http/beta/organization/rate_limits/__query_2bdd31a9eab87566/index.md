# Rate Limits

API versionAPI version: 2023-06-01

LanguageLanguage: cURL

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/rate_limits).

##### Endpoints

##### [List Organization Rate Limits](https://platform.claude.com/docs/en/api/http/beta/organization/rate_limits/list?version=2023-06-01)

GET/v1/organizations/rate\_limits

List Messages API rate limits for your organization.

##### Models



BetaOrganizationRateLimit object{ type: "rate\_limit", id, group, 3 more }



type: "rate\_limit"

Object type. Always `rate_limit` for organization rate-limit entries.

defaultrate\_limit

id: string

Identifier of this rate-limit entry. It is stable within the organization and differs between organizations; the group's own identifier is `group.id`. Pass it as `rate_limit_id` to set a workspace's overrides for this group.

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

limits: array of [BetaOrganizationRateLimitValue](https://platform.claude.com/docs/en/api/http/beta/organization/rate_limits?version=2023-06-01) { type, value }

The limiter values that apply to this group.

type: string

The limiter type (for example, `requests_per_minute` or `input_tokens_per_minute`).

value: number

The configured limit value for this limiter type.

models: array of string or null

Model names this entry's limits apply to, including aliases. `null` when `group_type` is not `"model_group"`.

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

BetaOrganizationRateLimitBatchGroup object{ type: "batch", id }



type: "batch"

Always `batch`: the Message Batches API.

defaultbatch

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

BetaOrganizationRateLimitSkillsGroup object{ type: "skills", id }



type: "skills"

Always `skills`: the Skills API.

defaultskills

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

BetaOrganizationRateLimitValue object{ type, value }

type: string

The limiter type (for example, `requests_per_minute` or `input_tokens_per_minute`).

value: number

The configured limit value for this limiter type.



BetaOrganizationRateLimitWebSearchGroup object{ type: "web\_search", id }



type: "web\_search"

Always `web_search`: the Messages API web search tool.

defaultweb\_search

id: string

Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Frate_limits+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
