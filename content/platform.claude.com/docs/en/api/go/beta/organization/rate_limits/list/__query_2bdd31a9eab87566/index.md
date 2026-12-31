# List Organization Rate Limits

List Messages API rate limits for your organization.

client.Beta.Organization.RateLimits.List(ctx, query) (\*PageCursor[[BetaOrganizationRateLimit](https://platform.claude.com/docs/en/api/go/beta/organization/rate_limits?version=2023-06-01)], error)

GET/v1/organizations/rate\_limits

API versionAPI version: 2023-06-01

StabilityStability: Beta

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/rate_limits/list).

List Messages API rate limits for your organization.

Each entry corresponds to one rate-limit group (either a model family
or an API-surface category such as the Message Batches API or the web
search tool) and contains the set of limiter values that apply to it.

When `limit` is omitted, every matching entry is returned in a single
page; when `limit` truncates the result, follow `next_page` to fetch
the remaining entries.

##### Parameters



query BetaOrganizationRateLimitListParams



GroupType [BetaOrganizationRateLimitListParamsGroupType](https://platform.claude.com/docs/en/api/go/beta/organization/rate_limits/list?version=2023-06-01) OptionalQuery parameter

Filter by group type.

const BetaOrganizationRateLimitListParamsGroupTypeBatch [BetaOrganizationRateLimitListParamsGroupType](https://platform.claude.com/docs/en/api/go/beta/organization/rate_limits/list?version=2023-06-01) = "batch"

const BetaOrganizationRateLimitListParamsGroupTypeFiles [BetaOrganizationRateLimitListParamsGroupType](https://platform.claude.com/docs/en/api/go/beta/organization/rate_limits/list?version=2023-06-01) = "files"

const BetaOrganizationRateLimitListParamsGroupTypeModelGroup [BetaOrganizationRateLimitListParamsGroupType](https://platform.claude.com/docs/en/api/go/beta/organization/rate_limits/list?version=2023-06-01) = "model\_group"

const BetaOrganizationRateLimitListParamsGroupTypeSkills [BetaOrganizationRateLimitListParamsGroupType](https://platform.claude.com/docs/en/api/go/beta/organization/rate_limits/list?version=2023-06-01) = "skills"

const BetaOrganizationRateLimitListParamsGroupTypeTokenCount [BetaOrganizationRateLimitListParamsGroupType](https://platform.claude.com/docs/en/api/go/beta/organization/rate_limits/list?version=2023-06-01) = "token\_count"

const BetaOrganizationRateLimitListParamsGroupTypeWebSearch [BetaOrganizationRateLimitListParamsGroupType](https://platform.claude.com/docs/en/api/go/beta/organization/rate_limits/list?version=2023-06-01) = "web\_search"



Limit param.Opt[int64] OptionalQuery parameter

Maximum number of items to return per page. Ranges from `1` to `1000`.

When omitted, every remaining entry is returned in a single page and `next_page` is `null`.

minimum1

maximum1000

Model param.Opt[string] OptionalQuery parameter

Filter to the single entry containing this model. Accepts full model names and aliases. Returns 404 if the model is not found or has no rate limits for this organization.

Page param.Opt[string] OptionalQuery parameter

Opaque cursor from a previous response's `next_page`.

##### Returns



type BetaOrganizationRateLimit struct { Type: "rate\_limit"; ID; Group; /\* 3 more \*/ }



Type RateLimit

Object type. Always `rate_limit` for organization rate-limit entries.

defaultrate\_limit

ID string

Identifier of this rate-limit entry. It is stable within the organization and differs between organizations; the group's own identifier is `group.id`. Pass it as `rate_limit_id` to set a workspace's overrides for this group.



Group BetaOrganizationRateLimitGroupUnion

The rate-limit group this entry's limits apply to. Its `type` equals `group_type`.

One of the following:



type BetaOrganizationRateLimitModelGroup struct { Type: "model\_group"; ID; DisplayName }



Type ModelGroup

Always `model_group`: a family of models.

defaultmodel\_group

ID string

Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.

DisplayName string

Human-readable name of the model group (for example, `Claude Sonnet 4.x`). For display only; it may change.



type BetaOrganizationRateLimitBatchGroup struct { Type: "batch"; ID }



Type Batch

Always `batch`: the Message Batches API.

defaultbatch

ID string

Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.



type BetaOrganizationRateLimitTokenCountGroup struct { Type: "token\_count"; ID }



Type TokenCount

Always `token_count`: the Token Count API.

defaulttoken\_count

ID string

Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.



type BetaOrganizationRateLimitFilesGroup struct { Type: "files"; ID }



Type Files

Always `files`: the Files API.

defaultfiles

ID string

Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.



type BetaOrganizationRateLimitSkillsGroup struct { Type: "skills"; ID }



Type Skills

Always `skills`: the Skills API.

defaultskills

ID string

Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.



type BetaOrganizationRateLimitWebSearchGroup struct { Type: "web\_search"; ID }



Type WebSearch

Always `web_search`: the Messages API web search tool.

defaultweb\_search

ID string

Opaque identifier of the rate-limit group (for example, `rlg_01VPTCmyiu5ZLsWkcxYG2pY8`). It is the same in every organization and never changes, unlike the entry's own identifier, which differs per organization.



Limits [][BetaOrganizationRateLimitValue](https://platform.claude.com/docs/en/api/go/beta/organization/rate_limits?version=2023-06-01)

The limiter values that apply to this group.

Type string

The limiter type (for example, `requests_per_minute` or `input_tokens_per_minute`).

Value int64

The configured limit value for this limiter type.

Models []string

Model names this entry's limits apply to, including aliases. `null` when `group_type` is not `"model_group"`.



GroupType BetaOrganizationRateLimitGroupType⁠Deprecated

Deprecated: use `group.type` instead. The kind of rate-limit group this entry represents. `model_group` entries apply to a family of models (listed in `models`); other values apply to an API-surface category and have `models` set to `null`. Always equal to `group.type`.

Use `group.type` instead. `group_type` is still returned and always equals `group.type`.

One of the following:

const BetaOrganizationRateLimitGroupTypeBatch BetaOrganizationRateLimitGroupType = "batch"

const BetaOrganizationRateLimitGroupTypeFiles BetaOrganizationRateLimitGroupType = "files"

const BetaOrganizationRateLimitGroupTypeModelGroup BetaOrganizationRateLimitGroupType = "model\_group"

const BetaOrganizationRateLimitGroupTypeSkills BetaOrganizationRateLimitGroupType = "skills"

const BetaOrganizationRateLimitGroupTypeTokenCount BetaOrganizationRateLimitGroupType = "token\_count"

const BetaOrganizationRateLimitGroupTypeWebSearch BetaOrganizationRateLimitGroupType = "web\_search"

List Organization Rate Limits

Go

```
package main

import (
	"context"
	"fmt"

	"github.com/anthropics/anthropic-sdk-go"
	"github.com/anthropics/anthropic-sdk-go/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Beta.Organization.RateLimits.List(context.TODO(), anthropic.BetaOrganizationRateLimitListParams{})
	if err != nil {
		panic(err.Error())
	}
	fmt.Printf("%+v\n", page)
}
```

Response 200



```
{
  "data": [
    {
      "id": "id",
      "group": {
        "id": "id",
        "display_name": "display_name",
        "type": "model_group"
      },
      "group_type": "batch",
      "limits": [
        {
          "type": "type",
          "value": 0
        }
      ],
      "models": [
        "string"
      ],
      "type": "rate_limit"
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
      "id": "id",
      "group": {
        "id": "id",
        "display_name": "display_name",
        "type": "model_group"
      },
      "group_type": "batch",
      "limits": [
        {
          "type": "type",
          "value": 0
        }
      ],
      "models": [
        "string"
      ],
      "type": "rate_limit"
    }
  ],
  "next_page": "next_page"
}
```

List Organization Rate Limits/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Frate_limits%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
