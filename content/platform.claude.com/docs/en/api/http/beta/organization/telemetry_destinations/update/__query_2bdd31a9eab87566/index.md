# Update a Telemetry Destination

Change a telemetry destination's settings, its state, or which workspaces it covers.

POST/v1/organizations/telemetry\_destinations/{destination\_id}

Requires `anthropic-beta: telemetry-destinations-2026-08-11`. Learn [how to send beta headers](https://platform.claude.com/docs/en/api/beta-headers).

API versionAPI version: 2023-06-01

LanguageLanguage: cURL



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations/update).

Change a telemetry destination's settings, its state, or which workspaces it covers.

Send at least one field. Omitted fields keep their stored values, except the registered headers, which a change of the endpoint's hostname or port removes. Only `display_name`, `traces`, `traces.endpoint_url`, `traces.content_mode`, `traces.max_content_bytes`, and individual `headers` values accept `null`.

If another request changes the destination while the update runs, the API returns a 409 `conflict_error`. Read the destination again, then retry the update.

See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry) to learn more about changing a destination.

##### Path parameters

destination\_id: string

ID of the destination (`tdst_...`).

##### Headers



"anthropic-version": optional string

The version of the Claude API you want to use.

Read more about versioning and our version history [here](https://platform.claude.com/docs/en/api/versioning?version=2023-06-01).



"anthropic-beta": optional array of [AnthropicBeta](https://platform.claude.com/docs/en/api/http/beta?version=2023-06-01)

This endpoint is in beta: requests must send `telemetry-destinations-2026-08-11` in this header.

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

##### Body

display\_name: optional string or null

New human-readable name, 1 to 255 characters. Null clears it.



endpoint\_url: optional string

The new base URL of the destination's OTLP/HTTP endpoint. The same rules as on create apply.

A change of hostname or port first removes every registered header, so send the headers for the new endpoint in the same request. When the destination has a `traces.endpoint_url`, such a change must also set `traces.endpoint_url` to a URL with the new hostname and port, or to `null`. A change of the path alone keeps the headers.

maxLength2048



headers: optional map[string] or null

Headers to set or remove. The API merges them into the destination's headers by name.

Names compare case-insensitively. A string value sets or replaces that header. A `null` value removes it. Headers that you omit don't change. The field itself can't be `null`.

A request that sets a header value must also include `endpoint_url`. The current URL is accepted.

The resulting set must stay within the same limits as on create. When the request sets a value, each stored value that it doesn't set counts as 4,096 bytes toward the 16,384-byte limit, because you can't read its real length. So to change one header of a destination that has four or more other headers, send the values of the others again in the same request.



state: optional [BetaTelemetryDestinationStateParams](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations?version=2023-06-01)

Whether the destination receives deliveries after the update. The field can't be `null`.

One of the following:



BetaTelemetryDestinationStateEnabledParams object{ type: "enabled" }

Start deliveries to the telemetry destination again.

This doesn't reset `delivery_health`.

type: "enabled"



BetaTelemetryDestinationStateDisabledParams object{ type: "disabled" }

Stop deliveries to the telemetry destination.

Spans produced while it is disabled aren't delivered later. A destination that is already disabled keeps its `reason`.

type: "disabled"



traces: optional [BetaTelemetryDestinationTracesParams](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations?version=2023-06-01) { content\_mode, enabled, endpoint\_url, max\_content\_bytes } or null

The traces settings to change. Omitted settings keep their stored values.

`null` sets every traces setting to its create default.



content\_mode: optional [BetaTelemetryDestinationContentMode](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations?version=2023-06-01) or null

What the exported spans contain. Defaults to `metadata_only` on create.

On update, `null` sets `metadata_only`.

One of the following:

"metadata\_only"

The spans contain identifiers, timing, status, token counts, and similar metadata. They don't contain prompt text, completion text, or tool inputs and outputs.



"content"

The spans contain the same metadata as `metadata_only`, plus message and tool content.

An organization with a data-handling restriction, such as under HIPAA, can't choose this mode. The API exports only metadata for such an organization, even to a destination that already has `content`.

enabled: optional boolean

Whether the destination receives traces. Defaults to true on create. It cannot be null.



endpoint\_url: optional string or null

The full URL of your collector's traces endpoint, for a collector that takes traces on a path other than `/v1/traces`. The API posts traces to it exactly as given and appends nothing.

The same rules as for `endpoint_url` apply, except that any path is allowed. It must have the same scheme, host, and port as `endpoint_url`. At most 2,048 characters.

On create, `null` is the same as leaving it out. On update, `null` removes it. The API then posts traces to `endpoint_url` with `/v1/traces` appended. A change of this URL alone keeps the registered headers.

maxLength2048



max\_content\_bytes: optional number or null

The most bytes of content that one exported span can contain, from 1 up to the API's maximum. `null` sets no bound, so only the API's maximum applies.

On create, leaving it out is the same as `null`. The error for a value above the maximum states the maximum.

formatint32



workspaces: optional [BetaTelemetryDestinationWorkspacesParams](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations?version=2023-06-01)

The new workspace scope, in the same form as on create. The field can't be `null`.

The API refuses an update that changes the type or sends `workspace_ids` while the destination's list has more than 750 workspaces. Remove workspaces one at a time until 750 or fewer remain, then send the update again.

One of the following:



BetaTelemetryDestinationWorkspacesAllParams object{ type: "all" }

Cover every workspace of the organization. Doesn't take `workspace_ids`.

An update that sets `all` empties the destination's workspace list.

type: "all"



BetaTelemetryDestinationWorkspacesIncludeParams object{ type: "include", workspace\_ids }

Cover only the workspaces on the list.

type: "include"



workspace\_ids: optional array of string

The IDs of the workspaces on the destination's list (`wrkspc_...`). At most 100 per request.

On create, these workspaces become the destination's list. If you leave `workspace_ids` out, the list starts empty. If the API refuses one of the IDs, it doesn't create the destination.

On update, `workspace_ids` replaces the whole list. A workspace that stays on the list keeps its entry and its `created_at`. An empty array empties the list. If you leave `workspace_ids` out and the type stays the same, the list doesn't change. If you leave it out and the type changes, the new list starts empty. After a change to `include` without `workspace_ids`, the destination doesn't cover any workspace until one is added. After a change to `exclude` without `workspace_ids`, it covers every workspace.

An ID sent more than once is added once. An archived workspace can't be added to a list. An update can keep an archived workspace that is already on the list.



BetaTelemetryDestinationWorkspacesExcludeParams object{ type: "exclude", workspace\_ids }

Cover every workspace of the organization except the workspaces on the list.

type: "exclude"



workspace\_ids: optional array of string

The IDs of the workspaces on the destination's list (`wrkspc_...`). At most 100 per request.

On create, these workspaces become the destination's list. If you leave `workspace_ids` out, the list starts empty. If the API refuses one of the IDs, it doesn't create the destination.

On update, `workspace_ids` replaces the whole list. A workspace that stays on the list keeps its entry and its `created_at`. An empty array empties the list. If you leave `workspace_ids` out and the type stays the same, the list doesn't change. If you leave it out and the type changes, the new list starts empty. After a change to `include` without `workspace_ids`, the destination doesn't cover any workspace until one is added. After a change to `exclude` without `workspace_ids`, it covers every workspace.

An ID sent more than once is added once. An archived workspace can't be added to a list. An update can keep an archived workspace that is already on the list.

##### Returns



BetaTelemetryDestination object{ type: "telemetry\_destination", id, created\_at, 8 more }

An OpenTelemetry destination: an OTLP/HTTP endpoint, the request headers sent with every delivery to it, what the exported spans contain, and which workspaces it covers. A destination belongs to an organization. A workspace's spans go to every enabled destination that covers it.

type: "telemetry\_destination"

id: string

The unique ID of the destination (`tdst_...`).



created\_at: string

Time the destination was created.

formatdate-time



delivery\_health: [BetaTelemetryDestinationDeliveryHealth](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations?version=2023-06-01) { last\_error, last\_error\_at, last\_success\_at }

The most recent delivery results for this destination.



last\_error: string or null

A message that describes the most recent failed delivery to the destination, or `null` if no delivery has failed yet.

Examples are `temporary DNS failure`, `TLS failure`, `timeout`, `connection failure`, `invalid address`, `HTTP error (status 503)`, and `redirect (status 301)`. The message is `invalid address` both for a hostname that doesn't exist and for an address that isn't publicly routable. It never contains the endpoint's response body, a header value, a network address, or TLS details.

`last_error` and `last_error_at` always change together. A later successful delivery doesn't clear them. If `last_success_at` is later than `last_error_at`, a delivery has succeeded since this failure.

See the [OpenTelemetry export guide](https://platform.claude.com/docs/en/manage-claude/opentelemetry) to learn the likely cause of each error.



last\_error\_at: string or null

Time of the failure that `last_error` describes. Changes together with `last_error`. Null until a delivery first fails.

formatdate-time



last\_success\_at: string or null

Time of the most recent successful delivery to the destination, or `null` if no delivery has succeeded yet.

formatdate-time

display\_name: string or null

Human-readable name for the destination. Null when none was set.



endpoint\_url: string

The base URL of the destination's OTLP/HTTP endpoint, exactly as registered.

The API appends the per-signal path, such as `/v1/traces`, on delivery, unless `traces.endpoint_url` is set.

header\_names: array of string

Names of the registered request headers. Header values are write-only and are never returned.



state: [BetaTelemetryDestinationState](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations?version=2023-06-01)

Whether the destination receives deliveries.

One of the following:



BetaTelemetryDestinationStateEnabled object{ type: "enabled" }

The telemetry destination receives the spans of the workspaces that it covers.

type: "enabled"



BetaTelemetryDestinationStateDisabled object{ type: "disabled", reason }

The API doesn't deliver anything to the telemetry destination.

Spans produced while it is disabled aren't delivered later.

type: "disabled"



reason: [BetaTelemetryDestinationDisabledReason](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations?version=2023-06-01)

Whether a caller or the API disabled the destination and, when the API did, why. Read-only.

One of the following:



traces: [BetaTelemetryDestinationTraces](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations?version=2023-06-01) { content\_mode, enabled, endpoint\_url, max\_content\_bytes }

The destination's settings for the traces it receives.



content\_mode: [BetaTelemetryDestinationContentMode](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations?version=2023-06-01)

What the exported spans contain.

One of the following:

"metadata\_only"

The spans contain identifiers, timing, status, token counts, and similar metadata. They don't contain prompt text, completion text, or tool inputs and outputs.



"content"

The spans contain the same metadata as `metadata_only`, plus message and tool content.

An organization with a data-handling restriction, such as under HIPAA, can't choose this mode. The API exports only metadata for such an organization, even to a destination that already has `content`.

enabled: boolean

Whether the destination receives traces. A destination whose `enabled` is false keeps its other settings.



endpoint\_url: string or null

The full URL that the API posts traces to, exactly as registered, or `null` if the destination doesn't have one.

When it is `null`, the API posts traces to `endpoint_url` with `/v1/traces` appended.



max\_content\_bytes: number or null

The most bytes of content that one exported span can contain, or `null` if only the API's maximum applies.

Content means model prompts and responses, and tool inputs and outputs. The API shortens longer content to this size before it delivers the span. A destination whose `content_mode` is `metadata_only` keeps this value. It applies once `content_mode` is `content`.

formatint32



updated\_at: string

Time of the last change to the destination's configuration or state. Changes to `delivery_health` don't change it.

An update that sets a header value always changes it, even when the value is the same as before. Adding or removing a single workspace on the destination's list doesn't change it. An update that changes the list does.

formatdate-time



workspaces: [BetaTelemetryDestinationWorkspaces](https://platform.claude.com/docs/en/api/http/beta/organization/telemetry_destinations?version=2023-06-01)

Which of the organization's workspaces the destination covers.

One of the following:



BetaTelemetryDestinationWorkspacesAll object{ type: "all" }

The destination covers every workspace of the organization, including the default workspace, archived workspaces, and workspaces created later. It doesn't have a list.

type: "all"



BetaTelemetryDestinationWorkspacesInclude object{ type: "include" }

The destination covers the workspaces on its list, and no others.

type: "include"



BetaTelemetryDestinationWorkspacesExclude object{ type: "exclude" }

The destination covers every workspace of the organization except the workspaces on its list. A workspace created later is covered until it is added to the list.

type: "exclude"

Update a Telemetry Destination

cURL

```
curl https://api.anthropic.com/v1/organizations/telemetry_destinations/$DESTINATION_ID \
    -H 'Content-Type: application/json' \
    -H 'anthropic-version: 2023-06-01' \
    -H 'anthropic-beta: telemetry-destinations-2026-08-11' \
    -H "X-Api-Key: $ANTHROPIC_API_KEY" \
    -d '{}'
```

Response 200



```
{
  "id": "id",
  "created_at": "2019-12-27T18:11:19.117Z",
  "delivery_health": {
    "last_error": "last_error",
    "last_error_at": "2019-12-27T18:11:19.117Z",
    "last_success_at": "2019-12-27T18:11:19.117Z"
  },
  "display_name": "display_name",
  "endpoint_url": "endpoint_url",
  "header_names": [
    "string"
  ],
  "state": {
    "type": "enabled"
  },
  "traces": {
    "content_mode": "metadata_only",
    "enabled": true,
    "endpoint_url": "endpoint_url",
    "max_content_bytes": 0
  },
  "type": "telemetry_destination",
  "updated_at": "2019-12-27T18:11:19.117Z",
  "workspaces": {
    "type": "all"
  }
}
```

##### Response examples

Response 200



```
{
  "id": "id",
  "created_at": "2019-12-27T18:11:19.117Z",
  "delivery_health": {
    "last_error": "last_error",
    "last_error_at": "2019-12-27T18:11:19.117Z",
    "last_success_at": "2019-12-27T18:11:19.117Z"
  },
  "display_name": "display_name",
  "endpoint_url": "endpoint_url",
  "header_names": [
    "string"
  ],
  "state": {
    "type": "enabled"
  },
  "traces": {
    "content_mode": "metadata_only",
    "enabled": true,
    "endpoint_url": "endpoint_url",
    "max_content_bytes": 0
  },
  "type": "telemetry_destination",
  "updated_at": "2019-12-27T18:11:19.117Z",
  "workspaces": {
    "type": "all"
  }
}
```

Update a Telemetry Destination/

Response examples

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Forganization%2Ftelemetry_destinations%2Fupdate+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
