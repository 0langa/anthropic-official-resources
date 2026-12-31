# Get Messages Usage Report

GET/v1/organizations/usage\_report/messages



The `retrieve_messages` method is not implemented in the Go SDK, but it is available in the following languages: [HTTP](https://platform.claude.com/docs/en/api/http/beta/organization/usage_report/retrieve_messages?version=2023-06-01). The HTTP reference is shown below.

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/organization/usage_report/retrieve_messages).

##### Query parameters



starting\_at: string

Time buckets that start on or after this RFC 3339 timestamp will be returned.
Each time bucket will be snapped to the start of the minute/hour/day in UTC.

formatdate-time

"account\_ids[]": optional array of string

Restrict usage returned to the specified user account ID(s).

"api\_key\_ids[]": optional array of string

Restrict usage returned to the specified API key ID(s).



bucket\_width: optional "1d" or "1h" or "1m"

Time granularity of the response data.

default1d

One of the following:

"1d"

"1h"

"1m"



"context\_window[]": optional array of [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/http/beta/organization/analytics?version=2023-06-01)

Restrict usage returned to the specified context window(s).

One of the following:

"0-200k"

"200k-1M"



ending\_at: optional string

Time buckets that end before this RFC 3339 timestamp will be returned.

formatdate-time



"group\_by[]": optional array of "account\_id" or "api\_key\_id" or "context\_window" or 6 more

Group by any subset of the available options.

One of the following:

"account\_id"

"api\_key\_id"

"context\_window"

"inference\_geo"

"model"

"service\_account\_id"

"service\_tier"

"speed"

"workspace\_id"



"inference\_geos[]": optional array of [BetaAnalyticsInferenceGeoFilter](https://platform.claude.com/docs/en/api/http/beta/organization/analytics?version=2023-06-01)

Restrict usage returned to the specified inference geo(s). Use `not_available` for models that do not support specifying `inference_geo`.

One of the following:

"global"

"not\_available"

"us"



limit: optional number

Maximum number of time buckets to return in the response.

The default and max limits depend on `bucket_width`:
• `"1d"`: Default of 7 days, maximum of 31 days
• `"1h"`: Default of 24 hours, maximum of 168 hours
• `"1m"`: Default of 60 minutes, maximum of 1440 minutes

"models[]": optional array of string

Restrict usage returned to the specified model(s).

page: optional string

Optionally set to the `next_page` token from the previous response.

"service\_account\_ids[]": optional array of string

Restrict usage returned to the specified service account ID(s).



"service\_tiers[]": optional array of "batch" or "flex" or "flex\_discount" or 3 more

Restrict usage returned to the specified service tier(s).

One of the following:

"batch"

"flex"

"flex\_discount"

"priority"

"priority\_on\_demand"

"standard"



"speeds[]": optional array of "standard" or "fast"

Restrict usage returned to the specified speed(s).

One of the following:

"standard"

"fast"

"workspace\_ids[]": optional array of string

Restrict usage returned to the specified workspace ID(s).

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

BetaMessagesUsageReport object{ data, has\_more, next\_page }



data: array of object{ ending\_at, results, starting\_at }

List of time buckets for this page, oldest first: one per `bucket_width` interval, including intervals with no usage (their `results` list is empty). A page holds at most `limit` buckets.



ending\_at: string

End of the time bucket (exclusive) in RFC 3339 format.

formatdate-time



results: array of object{ account\_id, api\_key\_id, cache\_creation, 11 more }

List of usage items for this time bucket. There may be multiple items if one or more `group_by[]` parameters are specified.

account\_id: string or null

ID of the user account that made the request. `null` if not grouping by account or for non-OAuth requests.

api\_key\_id: string or null

ID of the API key used. `null` if not grouping by API key or for usage in the Anthropic Console.



cache\_creation: [BetaCacheCreation](https://platform.claude.com/docs/en/api/http/beta/messages?version=2023-06-01) { ephemeral\_1h\_input\_tokens, ephemeral\_5m\_input\_tokens }

The number of input tokens for cache creation.



ephemeral\_1h\_input\_tokens: number

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



ephemeral\_5m\_input\_tokens: number

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0

cache\_read\_input\_tokens: number

The number of input tokens read from the cache.



context\_window: [BetaAnalyticsContextWindow](https://platform.claude.com/docs/en/api/http/beta/organization/analytics?version=2023-06-01) or null

Context window used. `null` if not grouping by context window.

One of the following:

"0-200k"

"200k-1M"



inference\_geo: [BetaAnalyticsInferenceGeoFilter](https://platform.claude.com/docs/en/api/http/beta/organization/analytics?version=2023-06-01) or null

Inference geo used matching requests' `inference_geo` parameter if set, otherwise the workspace's `default_inference_geo`.
For models that do not support specifying `inference_geo` the value is `"not_available"`. Always `null` if not grouping by inference geo.

One of the following:

"global"

"not\_available"

"us"

model: string or null

Model used. `null` if not grouping by model.

output\_tokens: number

The number of output tokens generated.



server\_tool\_use: [BetaAnalyticsServerToolUse](https://platform.claude.com/docs/en/api/http/beta/organization/analytics?version=2023-06-01) { web\_search\_requests }

Server-side tool usage metrics.

web\_search\_requests: number

The number of web search requests made.

service\_account\_id: string or null

ID of the service account that made the request. `null` if not grouping by service account or for non-OIDC-federation requests.



service\_tier: "batch" or "flex" or "flex\_discount" or 3 more or null

Service tier used. `null` if not grouping by service tier.

One of the following:

"batch"

"flex"

"flex\_discount"

"priority"

"priority\_on\_demand"

"standard"



speed: "standard" or "fast" or null

Speed of the usage. `null` if not grouping by speed.

One of the following:

"standard"

"fast"

uncached\_input\_tokens: number

The number of uncached input tokens processed.

workspace\_id: string or null

ID of the Workspace used. `null` if not grouping by workspace or for the default workspace.



starting\_at: string

Start of the time bucket (inclusive) in RFC 3339 format.

formatdate-time

has\_more: boolean

Indicates if there are more results.

next\_page: string or null

Opaque cursor for the next page, or `null` when `has_more` is false. Pass it as the `page` parameter in the next request.

Get Messages Usage Report

cURL

```
curl -G https://api.anthropic.com/v1/organizations/usage_report/messages \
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
          "account_id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
          "api_key_id": "apikey_01BcDeFgHjKmNpQrStUvWxYz",
          "cache_creation": {
            "ephemeral_1h_input_tokens": 0,
            "ephemeral_5m_input_tokens": 0
          },
          "cache_read_input_tokens": 200,
          "context_window": "0-200k",
          "inference_geo": "global",
          "model": "claude-opus-5-5",
          "output_tokens": 500,
          "server_tool_use": {
            "web_search_requests": 10
          },
          "service_account_id": "svac_01Hk3R9TWxq7CfQak00OiVw4",
          "service_tier": "standard",
          "speed": "standard",
          "uncached_input_tokens": 1500,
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
          "account_id": "user_01WxYzAbCdEfGhJkMnPqRsTu",
          "api_key_id": "apikey_01BcDeFgHjKmNpQrStUvWxYz",
          "cache_creation": {
            "ephemeral_1h_input_tokens": 0,
            "ephemeral_5m_input_tokens": 0
          },
          "cache_read_input_tokens": 200,
          "context_window": "0-200k",
          "inference_geo": "global",
          "model": "claude-opus-5-5",
          "output_tokens": 500,
          "server_tool_use": {
            "web_search_requests": 10
          },
          "service_account_id": "svac_01Hk3R9TWxq7CfQak00OiVw4",
          "service_tier": "standard",
          "speed": "standard",
          "uncached_input_tokens": 1500,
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

Get Messages Usage Report/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Forganization%2Fusage_report%2Fretrieve_messages+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
