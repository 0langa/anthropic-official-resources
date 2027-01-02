# Get Cost Over Time

Get cost in USD over time across a date range.

$ ant beta:organization:analytics:cost-report list

GET/v1/organizations/analytics/cost\_report

API versionAPI version: 2023-06-01

LanguageLanguage: CLI



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/cli/beta/organization/analytics/cost_report/list).

Get cost in USD over time across a date range.

Returns cost bucketed by minute, hour, or day, optionally broken down by
product, model, context window, inference region, speed, cost type, or
token type. Available to organizations on a Claude Enterprise plan.
Requires an API key with the `read:analytics` scope.

##### Parameters



--starting-at: string⁠Query parameter

Start of range, inclusive. RFC 3339 tz-aware. Must be within the last 365 days and no earlier than 2026-01-01T00:00:00Z.

formatdate-time



--bucket-width: optional "1d" or "1h" or "1m"⁠Query parameter

Time bucket granularity.

One of the following:

"1d"

"1h"

"1m"



--claude-tag-category: optional array of [BetaAnalyticsClaudeTagCategory](https://platform.claude.com/docs/en/api/cli/beta/organization/analytics?version=2023-06-01)⁠Query parameter

Filter to Claude Tag (Claude in Slack) usage in specific spend categories. Usage with no category never matches. `dm` usage is reported under the user's product rather than `claude-tag`, so combining this filter with `products[]=claude-tag` excludes it. Use `group_by[]=claude_tag_category` to break out per-category values.

maxItems100

One of the following:

"dm"

"engaged"

"monitoring"

"proactive"

"scheduled"



--claude-tag-user-id: optional array of string⁠Query parameter

Filter to Claude Tag (Claude in Slack) usage attributed to specific Slack users, by Slack user ID (for example `U0123ABCDEF`), not claude.ai user ID. Usage that is not Claude Tag, and Claude Tag usage not attributed to a single user, never matches. Use `group_by[]=claude_tag_user_id` to break out per-user values.

maxItems100



--context-window: optional array of [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/cli/beta/organization/analytics?version=2023-06-01)⁠Query parameter

Filter to specific context-window pricing tiers. Use `group_by[]=context_window` to break out per-tier values.

maxItems100

One of the following:

"0-200k"

"200k-1M"



--ending-at: optional string⁠Query parameter

End of range, exclusive. When omitted, defaults to the earlier of now and `starting_at` + 31 days. The range may span at most 31 days.

formatdate-time



--group-by: optional array of "claude\_tag\_category" or "claude\_tag\_user\_id" or "context\_window" or 8 more⁠Query parameter

Dimensions to break each time bucket out by. Defaults to no grouping (one total per bucket). Each bucket reports at most its top 100 groups; a group beyond that cap has no row in that bucket (there is no remainder row), so grouped buckets are not exhaustive when a dimension has more than 100 distinct values.

maxItems100

One of the following:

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

--inference-geo: optional array of [BetaAnalyticsInferenceGeoFilter](https://platform.claude.com/docs/en/api/cli/beta/organization/analytics?version=2023-06-01)⁠Query parameter

Filter to specific inference regions. `not_available` matches rows where the region is unset. Use `group_by[]=inference_geo` to break out per-region values.

maxItems100

One of the following:

"global"

"not\_available"

"us"



--limit: optional number⁠Query parameter

Maximum number of time buckets per page. Defaults and caps vary by `bucket_width` (`1d`: default 7, max 31; `1h`: default 24, max 168; `1m`: default 60, max 256).

minimum1



--model: optional array of string⁠Query parameter

Models to include. Defaults to all models. Use `group_by[]=model` to break out per-model values.

maxItems100

--page: optional string⁠Query parameter

Opaque cursor from a previous response's `next_page` field.



--product: optional array of [BetaAnalyticsProductFilter](https://platform.claude.com/docs/en/api/cli/beta/organization/analytics?version=2023-06-01)⁠Query parameter

Product surfaces to include. Defaults to all products. Use `group_by[]=product` to break out per-product values.

maxItems100

One of the following:

"chat"

"chat\_cowork\_unified"

"claude-tag"

"claude\_code"

"claude\_design"

"claude\_in\_chrome"

"cowork"

"office\_agent"



--rbac-group-id: optional array of string⁠Query parameter

Filter to usage attributed to specific RBAC groups. Accepts tagged RBAC group IDs (`rbac_group_...`) or bare group UUIDs. A row matches when the user belonged to any of the listed groups on the (UTC) day the usage occurred; usage with no group attribution never matches.

maxItems100



--slack-channel-id: optional array of string⁠Query parameter

Filter to usage originating from specific Slack channels. Use `group_by[]=slack_channel_id` to break out per-channel values.

maxItems100



--speed: optional array of "fast" or "standard"⁠Query parameter

Filter to fast or standard inference mode. Use `group_by[]=speed` to break out per-mode values.

maxItems100

One of the following:

"fast"

"standard"



--user-id: optional array of string⁠Query parameter

Filter to specific users by tagged user ID.

maxItems100

##### Returns



BetaAnalyticsCostBucketedResponse: object{ data, data\_refreshed\_at, has\_more, 2 more }



data: array of [BetaAnalyticsCostReportTimeBucket](https://platform.claude.com/docs/en/api/cli/beta/organization/analytics?version=2023-06-01) { ending\_at, results, starting\_at }

Time buckets for this page, oldest first: one per `bucket_width` interval, including intervals with no data (their `results` list is empty). A page holds at most `limit` buckets.



ending\_at: string

End of the time bucket (exclusive) in RFC 3339 format.

formatdate-time



results: array of [BetaAnalyticsCostBucketedResult](https://platform.claude.com/docs/en/api/cli/beta/organization/analytics?version=2023-06-01) { amount, claude\_tag\_category, claude\_tag\_user\_id, 12 more }

Rows for this time bucket. Empty when the bucket has no data; otherwise a single combined row when `group_by[]` is omitted, or one row per group (subject to the per-bucket group cap described on the `group_by[]` parameter).

amount: string

Amount (post-discount, pre-credit) in fractional cents.



claude\_tag\_category: "dm" or "engaged" or "monitoring" or 2 more

Claude Tag (Claude in Slack) spend category: `engaged` (a person addressed Claude in a channel or thread), `proactive` (Claude responded without being addressed), `scheduled` (a scheduled routine ran), `monitoring` (Claude watching a channel it was asked to monitor), or `dm` (direct messages with Claude). Populated only when `claude_tag_category` is in `group_by[]`; null for usage that is not Claude Tag. Direct-message usage is billed to the individual user and is reported under that user's product, not under `claude-tag`. New categories may be added over time.

One of the following:

"dm"

"engaged"

"monitoring"

"proactive"

"scheduled"

claude\_tag\_user\_id: string

Slack user ID (for example `U0123ABCDEF`) of the member the Claude Tag (Claude in Slack) usage is attributed to, not a claude.ai user ID. Populated only when `claude_tag_user_id` is in `group_by[]`; null for usage that is not Claude Tag and for Claude Tag usage that is not attributed to a single user (for example `monitoring`, and `proactive` usage Claude initiated), so per-user rows can sum to less than the Claude Tag total. Cannot be combined with `group_by[]=rbac_group_id` or the `rbac_group_ids[]` filter.



context\_window: "0-200k" or "200k-1M"

Context-window pricing tier of the usage or cost. Null unless `context_window` is in `group_by[]`; it can also be null on grouped rows with no context-window tier, such as code execution.

One of the following:

"0-200k"

"200k-1M"



cost\_type: "code\_execution" or "tokens" or "web\_search"

Cost component when `group_by[]=cost_type`; null otherwise (amount is the combined total).

One of the following:

"code\_execution"

"tokens"

"web\_search"

currency: string

Currency code for the cost amount. Currently always `"USD"`.



inference\_geo: "global" or "us"

Inference region of the usage or cost. Null unless `inference_geo` is in `group_by[]`; it can also be null on grouped rows where the region is not set (the rows that `inference_geos[]=not_available` matches).

One of the following:

"global"

"us"

list\_amount: string

List-price amount (pre-discount) in fractional cents.

model: string

Model that produced the usage or cost, as a model name in the form the `models[]` filter accepts (for example, `claude-opus-5-5`). Null unless `model` is in `group_by[]`; it can also be null on grouped rows whose usage or cost is not attributed to a specific model, such as code execution.

product: string

Product surface that produced the usage or cost. Null unless product is in `group_by[]`; it can also be null on grouped rows whose usage cannot be attributed to a known surface. Values include `chat`, `claude_code`, `cowork`, `office_agent`, `claude_in_chrome`, `claude_design`, `claude-tag`, and `chat_cowork_unified`. `claude-tag` is Claude Tag, the Claude product in Slack. `chat_cowork_unified` is Chat and Cowork unified, Cowork's features inside claude.ai chat: chat and Cowork usage by a member who has it turned on is reported under this value instead of `chat` or `cowork`. It is accepted as a filter only on deployments that offer Chat and Cowork unified. Some unattributed usage is reported as "other".

rbac\_group\_id: string

RBAC group (team) the usage is attributed to, in the public tagged `rbac_group_...` spelling — the same spelling the activity resources use for this key, so the same team has one id across resources and it round-trips as an `rbac_group_ids[]` filter value. Populated only when `rbac_group_id` is in `group_by[]`. Any-membership semantics: a user in several groups contributes their full usage to each of those groups' rows, so the named-group rows overlap and their sum can exceed the org total. A null value is the single unassigned row: users in no group on that (UTC) day. For the true org total, run the same query without `group_by[]`.

requests: number

Number of API requests in this row's scope. Null when `group_by` includes `cost_type` or `token_type` (the count has no per-component attribution; read it from the ungrouped response). For sandbox / code-execution events, this counts execution spans rather than HTTP requests (these rows surface with `product: null`).

slack\_channel\_id: string

Slack channel the usage originated from. Populated only when `slack_channel_id` is in `group_by[]`; null for usage outside Slack (and for rows recorded before channel attribution was enabled).



speed: "fast" or "standard"

Inference speed mode of the usage or cost: `fast` or `standard`. Null unless `speed` is in `group_by[]`.

One of the following:

"fast"

"standard"



token\_type: "cache\_creation.ephemeral\_1h\_input\_tokens" or "cache\_creation.ephemeral\_5m\_input\_tokens" or "cache\_read\_input\_tokens" or 2 more

Token type when `group_by[]=token_type` and `cost_type=tokens`; null otherwise.

One of the following:

"cache\_creation.ephemeral\_1h\_input\_tokens"

"cache\_creation.ephemeral\_5m\_input\_tokens"

"cache\_read\_input\_tokens"

"output\_tokens"

"uncached\_input\_tokens"



starting\_at: string

Start of the time bucket (inclusive) in RFC 3339 format.

formatdate-time



data\_refreshed\_at: string

RFC 3339 timestamp of the export this response was served from. Null when no export yet covers any part of the requested range, in which case every bucket's `results` list is empty. Buckets beyond this watermark are incomplete; for stable results, set `ending_at` to this value or earlier. Data is typically refreshed every 4 hours. Values can be revised as late events arrive and reconciliation runs, until about 7 days after the end of the calendar month the usage falls in; for example, values for October 1 can change until about November 7.

formatdate-time

has\_more: boolean

Whether another page is available. When true, pass `next_page` as the `page` parameter to fetch it.

next\_page: string

Opaque cursor for the next page, or null when `has_more` is false. Pass it as the `page` parameter, keeping the other parameters unchanged. A cursor can expire after the underlying data refreshes; the request then returns HTTP 410 and pagination must restart from the first page.

organization\_id: string

ID of the Organization.

Get Cost Over Time

CLI

```
ant beta:organization:analytics:cost-report list \
  --api-key my-anthropic-api-key \
  --starting-at ''\''2019-12-27T18:11:19.117Z'\'''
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

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fcli%2Fbeta%2Forganization%2Fanalytics%2Fcost_report%2Flist+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
