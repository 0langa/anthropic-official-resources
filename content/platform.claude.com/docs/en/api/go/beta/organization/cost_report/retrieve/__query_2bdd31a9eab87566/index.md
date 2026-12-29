# Get Cost Report

GET/v1/organizations/cost\_report



The `retrieve` method is not implemented in the Go SDK, but it is available in the following languages: [HTTP](https://platform.claude.com/docs/en/api/http/beta/organization/cost_report/retrieve?version=2023-06-01). The HTTP reference is shown below.

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/cost_report/retrieve).

##### Query parameters



starting\_at: string

Time buckets that start on or after this RFC 3339 timestamp will be returned.
Each time bucket will be snapped to the start of the minute/hour/day in UTC.

formatdate-time



bucket\_width: optional "1d"

Time granularity of the response data.

default1d



ending\_at: optional string

Time buckets that end before this RFC 3339 timestamp will be returned.

formatdate-time



"group\_by[]": optional array of "description" or "workspace\_id"

Group by any subset of the available options.

One of the following:

"description"

"workspace\_id"



limit: optional number

Maximum number of time buckets to return in the response.

default7

minimum1

maximum31

page: optional string

Optionally set to the `next_page` token from the previous response.

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).



"anthropic-beta": optional array of [AnthropicBeta](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

Optional header to specify the beta version(s) you want to use.

One of the following:

string

"message-batches-2024-09-24"

"prompt-caching-2024-07-31"

"computer-use-2024-10-22"

"computer-use-2025-01-24"

"pdfs-2024-09-25"

"token-counting-2024-11-01"

"token-efficient-tools-2025-02-19"

"output-128k-2025-02-19"

"files-api-2025-04-14"

"mcp-client-2025-04-04"

"mcp-client-2025-11-20"

"dev-full-thinking-2025-05-14"

"interleaved-thinking-2025-05-14"

"code-execution-2025-05-22"

"extended-cache-ttl-2025-04-11"

"context-1m-2025-08-07"

"context-management-2025-06-27"

"model-context-window-exceeded-2025-08-26"

"skills-2025-10-02"

"fast-mode-2026-02-01"

"output-300k-2026-03-24"

"user-profiles-2026-03-24"

"user-profiles-2026-08-18"

"user-profiles-2026-09-04"

"advisor-tool-2026-03-01"

"managed-agents-2026-04-01"

"cache-diagnosis-2026-04-07"

"dreaming-2026-04-21"

"thinking-token-count-2026-05-13"

"server-side-fallback-2026-06-01"

"server-side-fallback-2026-07-01"

"fallback-credit-2026-06-01"

"fallback-credit-2026-07-01"

"agent-memory-2026-07-22"

"mid-conversation-tool-changes-2026-07-01"

"compact-2026-01-12"

"computer-use-2025-11-24"

"mcp-tunnels-2026-06-22"

"structured-outputs-2025-11-13"

"task-budgets-2026-03-13"

"thinking-display-updates-2026-08-18"

"ce-user-management-2026-07-13"

"mid-conversation-output-config-2026-07-01"

"thinking-binding-controls-2026-08-01"

"mid-conversation-system-clear-at-2026-08-21"

"compact-2026-09-04"

"inline-tools-2026-09-15"

"mcp-client-2026-09-15"

"ce-plugins-2026-09-01"

"spend-limit-reads-2026-09-26"

"telemetry-destinations-2026-08-11"

"webhooks-2026-10-07"

##### Returns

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

Get Cost Report

cURL

```
curl -G https://api.anthropic.com/v1/organizations/cost_report \
    -H 'anthropic-version: 2023-06-01' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY" \
    -d 'starting_at=2024-10-30T23:58:27.427722Z'
```

Response 200



```
{
  "data": [
    {
      "ending_at": "2025-08-02T00:00:00Z",
      "results": [
        {
          "amount": "123.78912",
          "context_window": "0-200k",
          "cost_type": "tokens",
          "currency": "USD",
          "description": "Claude Opus 5.5 Usage - Input Tokens",
          "inference_geo": "global",
          "model": "claude-opus-5-5",
          "service_tier": "standard",
          "speed": "standard",
          "token_type": "cache_creation.ephemeral_1h_input_tokens",
          "workspace_id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx"
        }
      ],
      "starting_at": "2025-08-01T00:00:00Z"
    }
  ],
  "has_more": true,
  "next_page": "page_MjAyNS0wNS0xNFQwMDowMDowMFo="
}
```

##### Response examples

Response 200



```
{
  "data": [
    {
      "ending_at": "2025-08-02T00:00:00Z",
      "results": [
        {
          "amount": "123.78912",
          "context_window": "0-200k",
          "cost_type": "tokens",
          "currency": "USD",
          "description": "Claude Opus 5.5 Usage - Input Tokens",
          "inference_geo": "global",
          "model": "claude-opus-5-5",
          "service_tier": "standard",
          "speed": "standard",
          "token_type": "cache_creation.ephemeral_1h_input_tokens",
          "workspace_id": "wrkspc_01AbCdEfGhJkLmNpQrStUvWx"
        }
      ],
      "starting_at": "2025-08-01T00:00:00Z"
    }
  ],
  "has_more": true,
  "next_page": "page_MjAyNS0wNS0xNFQwMDowMDowMFo="
}
```

Get Cost Report/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fcost_report%2Fretrieve+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
