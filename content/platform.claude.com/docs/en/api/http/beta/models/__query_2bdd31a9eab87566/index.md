# Models

API versionAPI version: 2023-06-01

LanguageLanguage: cURL

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/http/beta/models).

##### Endpoints

##### [List Models](https://platform.claude.com/docs/en/api/http/beta/models/list?version=2023-06-01)

GET/v1/models

List available models.

##### [Get a Model](https://platform.claude.com/docs/en/api/http/beta/models/retrieve?version=2023-06-01)

GET/v1/models/{model\_id}

Get a specific model.

##### Models



BetaCapabilitySupport object{ supported }

Indicates whether a capability is supported.

supported: boolean

Whether this capability is supported by the model.



BetaCompactionCapability object{ summarize, supported }

Compaction capability details: whether the model accepts the top-level
`compaction` request parameter, with one entry per supported
`compaction.type` value.



summarize: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the summarize compaction type is supported.

supported: boolean

Whether this capability is supported by the model.

supported: boolean

Whether this capability is supported by the model.



BetaContextManagementCapability object{ clear\_thinking\_20251015, clear\_tool\_uses\_20250919, compact\_20260112, supported }

Context management capability details.



clear\_thinking\_20251015: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported } or null

Whether the clear\_thinking\_20251015 strategy is supported.

supported: boolean

Whether this capability is supported by the model.



clear\_tool\_uses\_20250919: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported } or null

Whether the clear\_tool\_uses\_20250919 strategy is supported.

supported: boolean

Whether this capability is supported by the model.



compact\_20260112: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported } or null

Whether the compact\_20260112 strategy is supported.

supported: boolean

Whether this capability is supported by the model.

supported: boolean

Whether this capability is supported by the model.



BetaEffortCapability object{ high, low, max, 3 more }

Effort (reasoning\_effort) capability details.



high: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model supports high effort level.

supported: boolean

Whether this capability is supported by the model.



low: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model supports low effort level.

supported: boolean

Whether this capability is supported by the model.



max: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model supports max effort level.

supported: boolean

Whether this capability is supported by the model.



medium: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model supports medium effort level.

supported: boolean

Whether this capability is supported by the model.

supported: boolean

Whether this capability is supported by the model.



xhigh: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported } or null

Whether the model supports xhigh effort level.

supported: boolean

Whether this capability is supported by the model.



BetaModelCapabilities object{ batch, citations, code\_execution, 8 more }

Model capability information.



batch: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model supports the Batch API.

supported: boolean

Whether this capability is supported by the model.



citations: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model supports citation generation.

supported: boolean

Whether this capability is supported by the model.



code\_execution: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether code that the model runs in the code execution tool can call the request's other tools, as in programmatic tool calling and dynamic filtering for web search and web fetch. Support for the code execution tool itself is in `server_tools.code_execution`.

supported: boolean

Whether this capability is supported by the model.



compaction: [BetaCompactionCapability](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { summarize, supported } or null⁠

Server-side compaction support (the top-level `compaction` parameter) and the accepted `compaction.type` values.



summarize: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the summarize compaction type is supported.

supported: boolean

Whether this capability is supported by the model.

supported: boolean

Whether this capability is supported by the model.



context\_management: [BetaContextManagementCapability](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { clear\_thinking\_20251015, clear\_tool\_uses\_20250919, compact\_20260112, supported }

Context management support and available strategies.



clear\_thinking\_20251015: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported } or null

Whether the clear\_thinking\_20251015 strategy is supported.

supported: boolean

Whether this capability is supported by the model.



clear\_tool\_uses\_20250919: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported } or null

Whether the clear\_tool\_uses\_20250919 strategy is supported.

supported: boolean

Whether this capability is supported by the model.



compact\_20260112: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported } or null

Whether the compact\_20260112 strategy is supported.

supported: boolean

Whether this capability is supported by the model.

supported: boolean

Whether this capability is supported by the model.



effort: [BetaEffortCapability](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { high, low, max, 3 more }

Effort (reasoning\_effort) support and available levels.



image\_input: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model accepts image content blocks.

supported: boolean

Whether this capability is supported by the model.



pdf\_input: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model accepts PDF content blocks.

supported: boolean

Whether this capability is supported by the model.



server\_tools: [BetaServerToolsCapability](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { code\_execution, supported, web\_search }

Whether this model supports the web search and code execution server tools. `supported` is true when the model supports at least one of the tools. A supported tool can still be rejected for your organization, for example when an admin has turned web search off.



code\_execution: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model supports the code execution tool: true when the model supports at least one version of the tool, not necessarily every version.

supported: boolean

Whether this capability is supported by the model.

supported: boolean

Whether this capability is supported by the model.



web\_search: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model supports the web search tool: true when the model supports at least one version of the tool, not necessarily every version.

supported: boolean

Whether this capability is supported by the model.



structured\_outputs: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model supports structured output / JSON mode / strict tool schemas.

supported: boolean

Whether this capability is supported by the model.



thinking: [BetaThinkingCapability](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported, types }

Thinking capability and supported type configurations.

supported: boolean

Whether this capability is supported by the model.



types: [BetaThinkingTypes](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { adaptive, between\_tools, disabled, enabled }

Supported thinking type configurations.



BetaModelInfo object{ type: "model", id, allowed\_fallback\_models, 9 more }



type: "model"

Object type.

For Models, this is always `"model"`.

defaultmodel

id: string

Unique model identifier.

allowed\_fallback\_models: array of string or null⁠

Model IDs this model accepts as `fallbacks[i].model` on the Messages API. An empty list means the `fallbacks` parameter is not supported for this model as primary.



capabilities: [BetaModelCapabilities](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { batch, citations, code\_execution, 8 more } or null

Object mapping capability names to their support details. Keys are always present for all known capabilities.



created\_at: string

RFC 3339 datetime string representing the time at which the model was released. May be set to an epoch value if the release date is unknown.

formatdate-time



deprecated\_at: string or null

RFC 3339 datetime string representing the time of the model's most recent deprecation. Populated for `deprecated` and `retired` models; `null` while the model is `active`.

formatdate-time

display\_name: string

A human-readable name for the model.



lifecycle: "active" or "deprecated" or "retired"

The model's current lifecycle stage.

- `active`: The model is available for use, open to new adopters, and not scheduled for retirement.
- `deprecated`: The model remains callable for organizations with existing access, but is headed for retirement and closed to new adopters.
- `retired`: The model is no longer available for use; inference requests naming it fail. It remains in the catalogue as the historical record of its retirement.

defaultactive

One of the following:

"active"

"deprecated"

"retired"



line: [BetaModelLine](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) or null

The model line this model belongs to, such as `opus` for both Claude Opus 4.5 and Claude Opus 4.6. More lines may be added. `null` when the model belongs to no line; do not infer a line from the `id`.

One of the following:

"haiku"

"sonnet"

"opus"

"fable"

"mythos"

max\_input\_tokens: number or null

Maximum input context window size in tokens for this model.

max\_tokens: number or null

Maximum value for the `max_tokens` parameter when using this model.



retires\_at: string or null

RFC 3339 datetime string representing the model's currently scheduled retirement date. The schedule can be revised until retirement occurs; `null` while the model is `active` or while no retirement is scheduled. A past date on a `deprecated` model means retirement is overdue, not that it has occurred: `lifecycle` is the retirement signal.

formatdate-time



BetaModelLine = "haiku" or "sonnet" or "opus" or 2 more

A Claude model line, such as `opus` or `sonnet`. More lines may be added as new values.

One of the following:

"haiku"

"sonnet"

"opus"

"fable"

"mythos"



BetaServerToolsCapability object{ code\_execution, supported, web\_search }

Web search and code execution tool support, with one entry per tool.



code\_execution: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model supports the code execution tool: true when the model supports at least one version of the tool, not necessarily every version.

supported: boolean

Whether this capability is supported by the model.

supported: boolean

Whether this capability is supported by the model.



web\_search: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model supports the web search tool: true when the model supports at least one version of the tool, not necessarily every version.

supported: boolean

Whether this capability is supported by the model.



BetaThinkingCapability object{ supported, types }

Thinking capability details.

supported: boolean

Whether this capability is supported by the model.



types: [BetaThinkingTypes](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { adaptive, between\_tools, disabled, enabled }

Supported thinking type configurations.



adaptive: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model accepts thinking with type 'adaptive' (the model decides whether and how much to think).

supported: boolean

Whether this capability is supported by the model.



between\_tools: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model accepts thinking with type 'between\_tools' (thinking turned off, and any short progress updates the model writes between tool calls come back as thinking blocks). False exactly when a request that sends it gets a 400 from this model. A request that sends 'between\_tools' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

supported: boolean

Whether this capability is supported by the model.



disabled: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model accepts thinking with type 'disabled' (thinking turned off). False exactly when a request that sends it gets a 400 from this model. True on a model that does not support thinking. A request that sends 'disabled' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

supported: boolean

Whether this capability is supported by the model.



enabled: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model accepts thinking with type 'enabled' (extended thinking with a caller-set `budget_tokens`).

supported: boolean

Whether this capability is supported by the model.



BetaThinkingTypes object{ adaptive, between\_tools, disabled, enabled }

Which `thinking.type` values the model accepts on requests. Read each key on its own: for example, `enabled` can be false while `disabled` is true.



adaptive: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model accepts thinking with type 'adaptive' (the model decides whether and how much to think).

supported: boolean

Whether this capability is supported by the model.



between\_tools: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model accepts thinking with type 'between\_tools' (thinking turned off, and any short progress updates the model writes between tool calls come back as thinking blocks). False exactly when a request that sends it gets a 400 from this model. A request that sends 'between\_tools' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

supported: boolean

Whether this capability is supported by the model.



disabled: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model accepts thinking with type 'disabled' (thinking turned off). False exactly when a request that sends it gets a 400 from this model. True on a model that does not support thinking. A request that sends 'disabled' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

supported: boolean

Whether this capability is supported by the model.



enabled: [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/http/beta/models?version=2023-06-01) { supported }

Whether the model accepts thinking with type 'enabled' (extended thinking with a caller-set `budget_tokens`).

supported: boolean

Whether this capability is supported by the model.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fhttp%2Fbeta%2Fmodels+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
