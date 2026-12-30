# Models

API versionAPI version: 2023-06-01

LanguageLanguage: Go

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/models).

##### Endpoints

##### [List Models](https://platform.claude.com/docs/en/api/go/beta/models/list?version=2023-06-01)

client.Beta.Models.List(ctx, params) (\*Page[[BetaModelInfo](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)], error)

GET/v1/models

List available models.

##### [Get a Model](https://platform.claude.com/docs/en/api/go/beta/models/retrieve?version=2023-06-01)

client.Beta.Models.Get(ctx, modelID, query) (\*[BetaModelInfo](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01), error)

GET/v1/models/{model\_id}

Get a specific model.

##### Models



type BetaCapabilitySupport struct { Supported }

Indicates whether a capability is supported.

Supported bool

Whether this capability is supported by the model.



type BetaCompactionCapability struct { Summarize; Supported }

Compaction capability details: whether the model accepts the top-level
`compaction` request parameter, with one entry per supported
`compaction.type` value.



Summarize [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the summarize compaction type is supported.

Supported bool

Whether this capability is supported by the model.

Supported bool

Whether this capability is supported by the model.



type BetaContextManagementCapability struct { ClearThinking20251015; ClearToolUses20250919; Compact20260112; Supported }

Context management capability details.



ClearThinking20251015 [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the clear\_thinking\_20251015 strategy is supported.

Supported bool

Whether this capability is supported by the model.



ClearToolUses20250919 [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the clear\_tool\_uses\_20250919 strategy is supported.

Supported bool

Whether this capability is supported by the model.



Compact20260112 [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the compact\_20260112 strategy is supported.

Supported bool

Whether this capability is supported by the model.

Supported bool

Whether this capability is supported by the model.



type BetaEffortCapability struct { High; Low; Max; /\* 3 more \*/ }

Effort (reasoning\_effort) capability details.



High [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model supports high effort level.

Supported bool

Whether this capability is supported by the model.



Low [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model supports low effort level.

Supported bool

Whether this capability is supported by the model.



Max [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model supports max effort level.

Supported bool

Whether this capability is supported by the model.



Medium [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model supports medium effort level.

Supported bool

Whether this capability is supported by the model.

Supported bool

Whether this capability is supported by the model.



Xhigh [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model supports xhigh effort level.

Supported bool

Whether this capability is supported by the model.



type BetaModelCapabilities struct { Batch; Citations; CodeExecution; /\* 8 more \*/ }

Model capability information.



Batch [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model supports the Batch API.

Supported bool

Whether this capability is supported by the model.



Citations [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model supports citation generation.

Supported bool

Whether this capability is supported by the model.



CodeExecution [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether code that the model runs in the code execution tool can call the request's other tools, as in programmatic tool calling and dynamic filtering for web search and web fetch. Support for the code execution tool itself is in `server_tools.code_execution`.

Supported bool

Whether this capability is supported by the model.



Compaction [BetaCompactionCapability](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)⁠

Server-side compaction support (the top-level `compaction` parameter) and the accepted `compaction.type` values.



Summarize [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the summarize compaction type is supported.

Supported bool

Whether this capability is supported by the model.

Supported bool

Whether this capability is supported by the model.



ContextManagement [BetaContextManagementCapability](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Context management support and available strategies.



ClearThinking20251015 [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the clear\_thinking\_20251015 strategy is supported.

Supported bool

Whether this capability is supported by the model.



ClearToolUses20250919 [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the clear\_tool\_uses\_20250919 strategy is supported.

Supported bool

Whether this capability is supported by the model.



Compact20260112 [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the compact\_20260112 strategy is supported.

Supported bool

Whether this capability is supported by the model.

Supported bool

Whether this capability is supported by the model.



Effort [BetaEffortCapability](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Effort (reasoning\_effort) support and available levels.



High [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model supports high effort level.

Supported bool

Whether this capability is supported by the model.



Low [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model supports low effort level.

Supported bool

Whether this capability is supported by the model.



Max [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model supports max effort level.

Supported bool

Whether this capability is supported by the model.



Medium [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model supports medium effort level.

Supported bool

Whether this capability is supported by the model.

Supported bool

Whether this capability is supported by the model.



Xhigh [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model supports xhigh effort level.

Supported bool

Whether this capability is supported by the model.



ImageInput [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model accepts image content blocks.

Supported bool

Whether this capability is supported by the model.



PDFInput [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model accepts PDF content blocks.

Supported bool

Whether this capability is supported by the model.



ServerTools [BetaServerToolsCapability](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether this model supports the web search and code execution server tools. `supported` is true when the model supports at least one of the tools. A supported tool can still be rejected for your organization, for example when an admin has turned web search off.



CodeExecution [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model supports the code execution tool: true when the model supports at least one version of the tool, not necessarily every version.

Supported bool

Whether this capability is supported by the model.

Supported bool

Whether this capability is supported by the model.



WebSearch [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model supports the web search tool: true when the model supports at least one version of the tool, not necessarily every version.

Supported bool

Whether this capability is supported by the model.



StructuredOutputs [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model supports structured output / JSON mode / strict tool schemas.

Supported bool

Whether this capability is supported by the model.



Thinking [BetaThinkingCapability](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Thinking capability and supported type configurations.

Supported bool

Whether this capability is supported by the model.



Types [BetaThinkingTypes](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Supported thinking type configurations.



Adaptive [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model accepts thinking with type 'adaptive' (the model decides whether and how much to think).

Supported bool

Whether this capability is supported by the model.



BetweenTools [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model accepts thinking with type 'between\_tools' (thinking turned off, and any short progress updates the model writes between tool calls come back as thinking blocks). False exactly when a request that sends it gets a 400 from this model. A request that sends 'between\_tools' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

Supported bool

Whether this capability is supported by the model.



Disabled [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model accepts thinking with type 'disabled' (thinking turned off). False exactly when a request that sends it gets a 400 from this model. True on a model that does not support thinking. A request that sends 'disabled' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

Supported bool

Whether this capability is supported by the model.



Enabled [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model accepts thinking with type 'enabled' (extended thinking with a caller-set `budget_tokens`).

Supported bool

Whether this capability is supported by the model.



type BetaModelInfo struct { Type: "model"; ID; AllowedFallbackModels; /\* 9 more \*/ }



Type Model

Object type.

For Models, this is always `"model"`.

defaultmodel

ID string

Unique model identifier.

AllowedFallbackModels []string⁠

Model IDs this model accepts as `fallbacks[i].model` on the Messages API. An empty list means the `fallbacks` parameter is not supported for this model as primary.



Capabilities [BetaModelCapabilities](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Object mapping capability names to their support details. Keys are always present for all known capabilities.



CreatedAt Time

RFC 3339 datetime string representing the time at which the model was released. May be set to an epoch value if the release date is unknown.

formatdate-time



DeprecatedAt Time

RFC 3339 datetime string representing the time of the model's most recent deprecation. Populated for `deprecated` and `retired` models; `null` while the model is `active`.

formatdate-time

DisplayName string

A human-readable name for the model.



Lifecycle BetaModelInfoLifecycle

The model's current lifecycle stage.

- `active`: The model is available for use, open to new adopters, and not scheduled for retirement.
- `deprecated`: The model remains callable for organizations with existing access, but is headed for retirement and closed to new adopters.
- `retired`: The model is no longer available for use; inference requests naming it fail. It remains in the catalogue as the historical record of its retirement.

defaultactive

One of the following:

const BetaModelInfoLifecycleActive BetaModelInfoLifecycle = "active"

const BetaModelInfoLifecycleDeprecated BetaModelInfoLifecycle = "deprecated"

const BetaModelInfoLifecycleRetired BetaModelInfoLifecycle = "retired"



Line [BetaModelLine](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

The model line this model belongs to, such as `opus` for both Claude Opus 4.5 and Claude Opus 4.6. More lines may be added. `null` when the model belongs to no line; do not infer a line from the `id`.

One of the following:

const BetaModelLineHaiku [BetaModelLine](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01) = "haiku"

const BetaModelLineSonnet [BetaModelLine](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01) = "sonnet"

const BetaModelLineOpus [BetaModelLine](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01) = "opus"

const BetaModelLineFable [BetaModelLine](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01) = "fable"

const BetaModelLineMythos [BetaModelLine](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01) = "mythos"

MaxInputTokens int64

Maximum input context window size in tokens for this model.

MaxTokens int64

Maximum value for the `max_tokens` parameter when using this model.



RetiresAt Time

RFC 3339 datetime string representing the model's currently scheduled retirement date. The schedule can be revised until retirement occurs; `null` while the model is `active` or while no retirement is scheduled. A past date on a `deprecated` model means retirement is overdue, not that it has occurred: `lifecycle` is the retirement signal.

formatdate-time



type BetaModelLine string

A Claude model line, such as `opus` or `sonnet`. More lines may be added as new values.

One of the following:

const BetaModelLineHaiku [BetaModelLine](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01) = "haiku"

const BetaModelLineSonnet [BetaModelLine](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01) = "sonnet"

const BetaModelLineOpus [BetaModelLine](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01) = "opus"

const BetaModelLineFable [BetaModelLine](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01) = "fable"

const BetaModelLineMythos [BetaModelLine](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01) = "mythos"



type BetaServerToolsCapability struct { CodeExecution; Supported; WebSearch }

Web search and code execution tool support, with one entry per tool.



CodeExecution [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model supports the code execution tool: true when the model supports at least one version of the tool, not necessarily every version.

Supported bool

Whether this capability is supported by the model.

Supported bool

Whether this capability is supported by the model.



WebSearch [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model supports the web search tool: true when the model supports at least one version of the tool, not necessarily every version.

Supported bool

Whether this capability is supported by the model.



type BetaThinkingCapability struct { Supported; Types }

Thinking capability details.

Supported bool

Whether this capability is supported by the model.



Types [BetaThinkingTypes](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Supported thinking type configurations.



Adaptive [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model accepts thinking with type 'adaptive' (the model decides whether and how much to think).

Supported bool

Whether this capability is supported by the model.



BetweenTools [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model accepts thinking with type 'between\_tools' (thinking turned off, and any short progress updates the model writes between tool calls come back as thinking blocks). False exactly when a request that sends it gets a 400 from this model. A request that sends 'between\_tools' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

Supported bool

Whether this capability is supported by the model.



Disabled [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model accepts thinking with type 'disabled' (thinking turned off). False exactly when a request that sends it gets a 400 from this model. True on a model that does not support thinking. A request that sends 'disabled' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

Supported bool

Whether this capability is supported by the model.



Enabled [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model accepts thinking with type 'enabled' (extended thinking with a caller-set `budget_tokens`).

Supported bool

Whether this capability is supported by the model.



type BetaThinkingTypes struct { Adaptive; BetweenTools; Disabled; Enabled }

Which `thinking.type` values the model accepts on requests. Read each key on its own: for example, `enabled` can be false while `disabled` is true.



Adaptive [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model accepts thinking with type 'adaptive' (the model decides whether and how much to think).

Supported bool

Whether this capability is supported by the model.



BetweenTools [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model accepts thinking with type 'between\_tools' (thinking turned off, and any short progress updates the model writes between tool calls come back as thinking blocks). False exactly when a request that sends it gets a 400 from this model. A request that sends 'between\_tools' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

Supported bool

Whether this capability is supported by the model.



Disabled [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model accepts thinking with type 'disabled' (thinking turned off). False exactly when a request that sends it gets a 400 from this model. True on a model that does not support thinking. A request that sends 'disabled' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

Supported bool

Whether this capability is supported by the model.



Enabled [BetaCapabilitySupport](https://platform.claude.com/docs/en/api/go/beta/models?version=2023-06-01)

Whether the model accepts thinking with type 'enabled' (extended thinking with a caller-set `budget_tokens`).

Supported bool

Whether this capability is supported by the model.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Fmodels+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
