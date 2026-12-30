# Cost Report

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/cost_report).



This resource is not implemented in the Go SDK, but it is available in the following languages: [HTTP](https://platform.claude.com/docs/en/api/http/beta/organization/cost_report?version=2023-06-01). The HTTP reference is shown below.

##### Endpoints

##### [Get Cost Report](https://platform.claude.com/docs/en/api/http/beta/organization/cost_report/retrieve?version=2023-06-01)

GET/v1/organizations/cost\_report

##### Models



BetaCostReport object{ data, has\_more, next\_page }



data: array of object{ ending\_at, results, starting\_at }

List of time buckets for this page, oldest first: one per `bucket_width` interval, including intervals with no costs (their `results` list is empty). A page holds at most `limit` buckets.



ending\_at: string

End of the time bucket (exclusive) in RFC 3339 format.

formatdate-time



results: array of object{ amount, context\_window, cost\_type, 8 more }

List of cost items for this time bucket. There may be multiple items if one or more `group_by[]` parameters are specified.

amount: string

Cost amount in lowest currency units (e.g. cents) as a decimal string. For example, `"123.45"` in `"USD"` represents `$1.23`.



context\_window: [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/http/beta/organization/analytics?version=2023-06-01) or null

Input context window used. `null` if not grouping by description or for non-token costs.

One of the following:

"0-200k"

"200k-1M"



cost\_type: "code\_execution" or "session\_usage" or "tokens" or "web\_search" or null

Type of cost. `null` if not grouping by description.

One of the following:

"code\_execution"

"session\_usage"

"tokens"

"web\_search"

currency: string

Currency code for the cost amount. Currently always `"USD"`.

description: string or null

Description of the cost item. `null` if not grouping by description.



inference\_geo: [BetaAnalyticsInferenceGeoFilter](https://platform.claude.com/docs/en/api/http/beta/organization/analytics?version=2023-06-01) or null

Inference geo used matching requests' `inference_geo` parameter if set, otherwise the workspace's `default_inference_geo`.
For models that do not support specifying `inference_geo` the value is `"not_available"`. Always `null` if not grouping by inference geo.

One of the following:

"global"

"not\_available"

"us"

model: string or null

Model name used. `null` if not grouping by description or for non-token costs.



service\_tier: "batch" or "standard" or null

Service tier used. `null` if not grouping by description or for non-token costs.

One of the following:

"batch"

"standard"



speed: "standard" or "fast" or null

Speed used. `null` if not grouping by description, or for non-token costs.

One of the following:

"standard"

"fast"



token\_type: [BetaAnalyticsTokenType](https://platform.claude.com/docs/en/api/http/beta/organization/analytics?version=2023-06-01) or null

Type of token. `null` if not grouping by description or for non-token costs.

One of the following:

"cache\_creation.ephemeral\_1h\_input\_tokens"

"cache\_creation.ephemeral\_5m\_input\_tokens"

"cache\_read\_input\_tokens"

"output\_tokens"

"uncached\_input\_tokens"

workspace\_id: string or null

ID of the Workspace this cost is associated with. `null` if not grouping by workspace or for the default workspace.



starting\_at: string

Start of the time bucket (inclusive) in RFC 3339 format.

formatdate-time

has\_more: boolean

Indicates if there are more results.

next\_page: string or null

Opaque cursor for the next page, or `null` when `has_more` is false. Pass it as the `page` parameter in the next request.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fcost_report+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
