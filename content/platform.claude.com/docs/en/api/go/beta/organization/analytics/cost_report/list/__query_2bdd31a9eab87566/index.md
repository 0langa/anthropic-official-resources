# Get Cost Over Time

Get cost in USD over time across a date range.

client.Beta.Organization.Analytics.CostReport.List(ctx, query) (\*ReportPageCursor[[BetaAnalyticsCostReportTimeBucket](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)], error)

GET/v1/organizations/analytics/cost\_report

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/cost_report/list).

Get cost in USD over time across a date range.

Returns cost bucketed by minute, hour, or day, optionally broken down by
product, model, context window, inference region, speed, cost type, or
token type. Available to organizations on a Claude Enterprise plan.
Requires an API key with the `read:analytics` scope.

##### Parameters



query BetaOrganizationAnalyticsCostReportListParams



StartingAt [Time](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/cost_report/list?version=2023-06-01)⁠Query parameter

Start of range, inclusive. RFC 3339 tz-aware. Must be within the last 365 days and no earlier than 2026-01-01T00:00:00Z.

formatdate-time



BucketWidth [BetaOrganizationAnalyticsCostReportListParamsBucketWidth](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/cost_report/list?version=2023-06-01) OptionalQuery parameter

Time bucket granularity.

const BetaOrganizationAnalyticsCostReportListParamsBucketWidthDay [BetaOrganizationAnalyticsCostReportListParamsBucketWidth](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/cost_report/list?version=2023-06-01) = "1d"

const BetaOrganizationAnalyticsCostReportListParamsBucketWidthHour [BetaOrganizationAnalyticsCostReportListParamsBucketWidth](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/cost_report/list?version=2023-06-01) = "1h"

const BetaOrganizationAnalyticsCostReportListParamsBucketWidthMinute [BetaOrganizationAnalyticsCostReportListParamsBucketWidth](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/cost_report/list?version=2023-06-01) = "1m"



ClaudeTagCategories [][BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) OptionalQuery parameter

Filter to Claude Tag (Claude in Slack) usage in specific spend categories. Usage with no category never matches. `dm` usage is reported under the user's product rather than `claude-tag`, so combining this filter with `products[]=claude-tag` excludes it. Use `group_by[]=claude_tag_category` to break out per-category values.

maxItems100

const BetaAnalyticsClaudeTagCategoryDm [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "dm"

const BetaAnalyticsClaudeTagCategoryEngaged [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "engaged"

const BetaAnalyticsClaudeTagCategoryMonitoring [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "monitoring"

const BetaAnalyticsClaudeTagCategoryProactive [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "proactive"

const BetaAnalyticsClaudeTagCategoryScheduled [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "scheduled"



ClaudeTagUserIDs []string OptionalQuery parameter

Filter to Claude Tag (Claude in Slack) usage attributed to specific Slack users, by Slack user ID (for example `U0123ABCDEF`), not claude.ai user ID. Usage that is not Claude Tag, and Claude Tag usage not attributed to a single user, never matches. Use `group_by[]=claude_tag_user_id` to break out per-user values.

maxItems100



ContextWindows [][BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) OptionalQuery parameter

Filter to specific context-window pricing tiers. Use `group_by[]=context_window` to break out per-tier values.

maxItems100

const BetaAnalyticsContextWindowFrom0To200k [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "0-200k"

const BetaAnalyticsContextWindowFrom200kTo1M [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "200k-1M"



EndingAt param.Opt[[Time](https://platform.claude.com/docs/en/api/go/beta/organization/analytics/cost_report/list?version=2023-06-01)] OptionalQuery parameter

End of range, exclusive. When omitted, defaults to the earlier of now and `starting_at` + 31 days. The range may span at most 31 days.

formatdate-time



GroupBy []string OptionalQuery parameter

Dimensions to break each time bucket out by. Defaults to no grouping (one total per bucket). Each bucket reports at most its top 100 groups; a group beyond that cap has no row in that bucket (there is no remainder row), so grouped buckets are not exhaustive when a dimension has more than 100 distinct values.

maxItems100

"claude\_tag\_category"

"claude\_tag\_user\_id"

"context\_window"

"cost\_type"

"inference\_geo"

"model"

"product"

"rbac\_group\_id"

"slack\_channel\_id"

"speed"

"token\_type"



InferenceGeos [][BetaAnalyticsInferenceGeoFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) OptionalQuery parameter

Filter to specific inference regions. `not_available` matches rows where the region is unset. Use `group_by[]=inference_geo` to break out per-region values.

maxItems100

const BetaAnalyticsInferenceGeoFilterGlobal [BetaAnalyticsInferenceGeoFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "global"

const BetaAnalyticsInferenceGeoFilterNotAvailable [BetaAnalyticsInferenceGeoFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "not\_available"

const BetaAnalyticsInferenceGeoFilterUs [BetaAnalyticsInferenceGeoFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "us"



Limit param.Opt[int64] OptionalQuery parameter

Maximum number of time buckets per page. Defaults and caps vary by `bucket_width` (`1d`: default 7, max 31; `1h`: default 24, max 168; `1m`: default 60, max 256).

minimum1



Models []string OptionalQuery parameter

Models to include. Defaults to all models. Use `group_by[]=model` to break out per-model values.

maxItems100

Page param.Opt[string] OptionalQuery parameter

Opaque cursor from a previous response's `next_page` field.



Products [][BetaAnalyticsProductFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) OptionalQuery parameter

Product surfaces to include. Defaults to all products. Use `group_by[]=product` to break out per-product values.

maxItems100

const BetaAnalyticsProductFilterChat [BetaAnalyticsProductFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "chat"

const BetaAnalyticsProductFilterChatCoworkUnified [BetaAnalyticsProductFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "chat\_cowork\_unified"

const BetaAnalyticsProductFilterClaudeTag [BetaAnalyticsProductFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "claude-tag"

const BetaAnalyticsProductFilterClaudeCode [BetaAnalyticsProductFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "claude\_code"

const BetaAnalyticsProductFilterClaudeDesign [BetaAnalyticsProductFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "claude\_design"

const BetaAnalyticsProductFilterClaudeInChrome [BetaAnalyticsProductFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "claude\_in\_chrome"

const BetaAnalyticsProductFilterCowork [BetaAnalyticsProductFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "cowork"

const BetaAnalyticsProductFilterOfficeAgent [BetaAnalyticsProductFilter](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "office\_agent"



RBACGroupIDs []string OptionalQuery parameter

Filter to usage attributed to specific RBAC groups. Accepts tagged RBAC group IDs (`rbac_group_...`) or bare group UUIDs. A row matches when the user belonged to any of the listed groups on the (UTC) day the usage occurred; usage with no group attribution never matches.

maxItems100



SlackChannelIDs []string OptionalQuery parameter

Filter to usage originating from specific Slack channels. Use `group_by[]=slack_channel_id` to break out per-channel values.

maxItems100



Speeds []string OptionalQuery parameter

Filter to fast or standard inference mode. Use `group_by[]=speed` to break out per-mode values.

maxItems100

"fast"

"standard"



UserIDs []string OptionalQuery parameter

Filter to specific users by tagged user ID.

maxItems100

##### Returns



type BetaAnalyticsCostReportTimeBucket struct { EndingAt; Results; StartingAt }



EndingAt Time

End of the time bucket (exclusive) in RFC 3339 format.

formatdate-time



Results [][BetaAnalyticsCostBucketedResult](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Rows for this time bucket. Empty when the bucket has no data; otherwise a single combined row when `group_by[]` is omitted, or one row per group (subject to the per-bucket group cap described on the `group_by[]` parameter).

Amount string

Amount (post-discount, pre-credit) in fractional cents.



ClaudeTagCategory [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Claude Tag (Claude in Slack) spend category: `engaged` (a person addressed Claude in a channel or thread), `proactive` (Claude responded without being addressed), `scheduled` (a scheduled routine ran), `monitoring` (Claude watching a channel it was asked to monitor), or `dm` (direct messages with Claude). Populated only when `claude_tag_category` is in `group_by[]`; null for usage that is not Claude Tag. Direct-message usage is billed to the individual user and is reported under that user's product, not under `claude-tag`. New categories may be added over time.

One of the following:

const BetaAnalyticsClaudeTagCategoryDm [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "dm"

const BetaAnalyticsClaudeTagCategoryEngaged [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "engaged"

const BetaAnalyticsClaudeTagCategoryMonitoring [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "monitoring"

const BetaAnalyticsClaudeTagCategoryProactive [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "proactive"

const BetaAnalyticsClaudeTagCategoryScheduled [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "scheduled"

ClaudeTagUserID string

Slack user ID (for example `U0123ABCDEF`) of the member the Claude Tag (Claude in Slack) usage is attributed to, not a claude.ai user ID. Populated only when `claude_tag_user_id` is in `group_by[]`; null for usage that is not Claude Tag and for Claude Tag usage that is not attributed to a single user (for example `monitoring`, and `proactive` usage Claude initiated), so per-user rows can sum to less than the Claude Tag total. Cannot be combined with `group_by[]=rbac_group_id` or the `rbac_group_ids[]` filter.



ContextWindow [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Context-window pricing tier of the usage or cost. Null unless `context_window` is in `group_by[]`; it can also be null on grouped rows with no context-window tier, such as code execution.

One of the following:

const BetaAnalyticsContextWindowFrom0To200k [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "0-200k"

const BetaAnalyticsContextWindowFrom200kTo1M [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "200k-1M"



CostType [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Cost component when `group_by[]=cost_type`; null otherwise (amount is the combined total).

One of the following:

const BetaAnalyticsCostTypeCodeExecution [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "code\_execution"

const BetaAnalyticsCostTypeTokens [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "tokens"

const BetaAnalyticsCostTypeWebSearch [BetaAnalyticsCostType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "web\_search"



Currency string

Currency code for the cost amount. Currently always `"USD"`.

defaultUSD



InferenceGeo BetaAnalyticsCostBucketedResultInferenceGeo

Inference region of the usage or cost. Null unless `inference_geo` is in `group_by[]`; it can also be null on grouped rows where the region is not set (the rows that `inference_geos[]=not_available` matches).

One of the following:

const BetaAnalyticsCostBucketedResultInferenceGeoGlobal BetaAnalyticsCostBucketedResultInferenceGeo = "global"

const BetaAnalyticsCostBucketedResultInferenceGeoUs BetaAnalyticsCostBucketedResultInferenceGeo = "us"

ListAmount string

List-price amount (pre-discount) in fractional cents.

Model string

Model that produced the usage or cost, as a model name in the form the `models[]` filter accepts (for example, `claude-opus-5-5`). Null unless `model` is in `group_by[]`; it can also be null on grouped rows whose usage or cost is not attributed to a specific model, such as code execution.

Product string

Product surface that produced the usage or cost. Null unless product is in `group_by[]`; it can also be null on grouped rows whose usage cannot be attributed to a known surface. Values include `chat`, `claude_code`, `cowork`, `office_agent`, `claude_in_chrome`, `claude_design`, `claude-tag`, and `chat_cowork_unified`. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only on deployments that offer Chat and Cowork unified. Some unattributed usage is reported as "other".

RBACGroupID string

RBAC group (team) the usage is attributed to, in the public tagged `rbac_group_...` spelling — the same spelling the activity resources use for this key, so the same team has one id across resources and it round-trips as an `rbac_group_ids[]` filter value. Populated only when `rbac_group_id` is in `group_by[]`. Any-membership semantics: a user in several groups contributes their full usage to each of those groups' rows, so the named-group rows overlap and their sum can exceed the org total. A null value is the single unassigned row: users in no group on that (UTC) day. For the true org total, run the same query without `group_by[]`.

Requests int64

Number of API requests in this row's scope. Null when `group_by` includes `cost_type` or `token_type` (the count has no per-component attribution; read it from the ungrouped response). For sandbox / code-execution events, this counts execution spans rather than HTTP requests (these rows surface with `product: null`).

SlackChannelID string

Slack channel the usage originated from. Populated only when `slack_channel_id` is in `group_by[]`; null for usage outside Slack (and for rows recorded before channel attribution was enabled).



Speed BetaAnalyticsCostBucketedResultSpeed

Inference speed mode of the usage or cost: `fast` or `standard`. Null unless `speed` is in `group_by[]`.

One of the following:

const BetaAnalyticsCostBucketedResultSpeedFast BetaAnalyticsCostBucketedResultSpeed = "fast"

const BetaAnalyticsCostBucketedResultSpeedStandard BetaAnalyticsCostBucketedResultSpeed = "standard"



TokenType [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01)

Token type when `group_by[]=token_type` and `cost_type=tokens`; null otherwise.

One of the following:

const BetaAnalyticsTokenTypeCacheCreationEphemeral1hInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "cache\_creation.ephemeral\_1h\_input\_tokens"

const BetaAnalyticsTokenTypeCacheCreationEphemeral5mInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "cache\_creation.ephemeral\_5m\_input\_tokens"

const BetaAnalyticsTokenTypeCacheReadInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "cache\_read\_input\_tokens"

const BetaAnalyticsTokenTypeOutputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "output\_tokens"

const BetaAnalyticsTokenTypeUncachedInputTokens [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/go/beta/organization/analytics?version=2023-06-01) = "uncached\_input\_tokens"



StartingAt Time

Start of the time bucket (inclusive) in RFC 3339 format.

formatdate-time

Get Cost Over Time

Go

```
package main

import (
	"context"
	"fmt"
	"time"

	"github.com/anthropics/anthropic-sdk-go"
	"github.com/anthropics/anthropic-sdk-go/option"
)

func main() {
	client := anthropic.NewClient(
		option.WithAPIKey("my-anthropic-api-key"),
	)
	page, err := client.Beta.Organization.Analytics.CostReport.List(context.TODO(), anthropic.BetaOrganizationAnalyticsCostReportListParams{
		StartingAt: time.Now(),
	})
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
      "ending_at": "2019-12-27T18:11:19.117Z",
      "results": [
        {
          "amount": "amount",
          "claude_tag_category": "dm",
          "claude_tag_user_id": "U0123ABCDEF",
          "context_window": "0-200k",
          "cost_type": "code_execution",
          "currency": "USD",
          "inference_geo": "global",
          "list_amount": "list_amount",
          "model": "claude-opus-5-5",
          "product": "chat",
          "rbac_group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
          "requests": 0,
          "slack_channel_id": "C0123ABCDEF",
          "speed": "fast",
          "token_type": "cache_creation.ephemeral_1h_input_tokens"
        }
      ],
      "starting_at": "2019-12-27T18:11:19.117Z"
    }
  ],
  "data_refreshed_at": "2019-12-27T18:11:19.117Z",
  "has_more": true,
  "next_page": "next_page",
  "organization_id": "org_013FP9SaFPBg7Kw7fetjn6cF"
}
```

##### Response examples

Response 200



```
{
  "data": [
    {
      "ending_at": "2019-12-27T18:11:19.117Z",
      "results": [
        {
          "amount": "amount",
          "claude_tag_category": "dm",
          "claude_tag_user_id": "U0123ABCDEF",
          "context_window": "0-200k",
          "cost_type": "code_execution",
          "currency": "USD",
          "inference_geo": "global",
          "list_amount": "list_amount",
          "model": "claude-opus-5-5",
          "product": "chat",
          "rbac_group_id": "rbac_group_012rppKaSVsmTo6NqRDXQXNF",
          "requests": 0,
          "slack_channel_id": "C0123ABCDEF",
          "speed": "fast",
          "token_type": "cache_creation.ephemeral_1h_input_tokens"
        }
      ],
      "starting_at": "2019-12-27T18:11:19.117Z"
    }
  ],
  "data_refreshed_at": "2019-12-27T18:11:19.117Z",
  "has_more": true,
  "next_page": "next_page",
  "organization_id": "org_013FP9SaFPBg7Kw7fetjn6cF"
}
```

Get Cost Over Time/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fanalytics%2Fcost_report%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
