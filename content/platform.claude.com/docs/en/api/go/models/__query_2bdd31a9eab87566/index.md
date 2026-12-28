# Models

API versionAPI version: 2023-06-01

LanguageLanguage: Go

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/models).

##### Endpoints

##### [List Models](https://platform.claude.com/docs/en/api/go/models/list?version=2023-06-01)

client.Models.List(ctx, params) (\*Page[[ModelInfo](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)], error)

GET/v1/models

List available models.

##### [Get a Model](https://platform.claude.com/docs/en/api/go/models/retrieve?version=2023-06-01)

client.Models.Get(ctx, modelID, query) (\*[ModelInfo](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01), error)

GET/v1/models/{model\_id}

Get a specific model.

##### Models



type CapabilitySupport struct { Supported }

Indicates whether a capability is supported.

Supported bool

Whether this capability is supported by the model.



type ContextManagementCapability struct { ClearThinking20251015; ClearToolUses20250919; Compact20260112; Supported }

Context management capability details.



ClearThinking20251015 [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the clear\_thinking\_20251015 strategy is supported.

Supported bool

Whether this capability is supported by the model.



ClearToolUses20250919 [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the clear\_tool\_uses\_20250919 strategy is supported.

Supported bool

Whether this capability is supported by the model.



Compact20260112 [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the compact\_20260112 strategy is supported.

Supported bool

Whether this capability is supported by the model.

Supported bool

Whether this capability is supported by the model.



type EffortCapability struct { High; Low; Max; /\* 3 more \*/ }

Effort (reasoning\_effort) capability details.



High [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model supports high effort level.

Supported bool

Whether this capability is supported by the model.



Low [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model supports low effort level.

Supported bool

Whether this capability is supported by the model.



Max [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model supports max effort level.

Supported bool

Whether this capability is supported by the model.



Medium [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model supports medium effort level.

Supported bool

Whether this capability is supported by the model.

Supported bool

Whether this capability is supported by the model.



Xhigh [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model supports xhigh effort level.

Supported bool

Whether this capability is supported by the model.



type ModelCapabilities struct { Batch; Citations; CodeExecution; /\* 7 more \*/ }

Model capability information.



Batch [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model supports the Batch API.

Supported bool

Whether this capability is supported by the model.



Citations [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model supports citation generation.

Supported bool

Whether this capability is supported by the model.



CodeExecution [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether code that the model runs in the code execution tool can call the request's other tools, as in programmatic tool calling and dynamic filtering for web search and web fetch. Support for the code execution tool itself is in `server_tools.code_execution`.

Supported bool

Whether this capability is supported by the model.



ContextManagement [ContextManagementCapability](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Context management support and available strategies.



ClearThinking20251015 [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the clear\_thinking\_20251015 strategy is supported.

Supported bool

Whether this capability is supported by the model.



ClearToolUses20250919 [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the clear\_tool\_uses\_20250919 strategy is supported.

Supported bool

Whether this capability is supported by the model.



Compact20260112 [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the compact\_20260112 strategy is supported.

Supported bool

Whether this capability is supported by the model.

Supported bool

Whether this capability is supported by the model.



Effort [EffortCapability](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Effort (reasoning\_effort) support and available levels.



High [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model supports high effort level.

Supported bool

Whether this capability is supported by the model.



Low [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model supports low effort level.

Supported bool

Whether this capability is supported by the model.



Max [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model supports max effort level.

Supported bool

Whether this capability is supported by the model.



Medium [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model supports medium effort level.

Supported bool

Whether this capability is supported by the model.

Supported bool

Whether this capability is supported by the model.



Xhigh [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model supports xhigh effort level.

Supported bool

Whether this capability is supported by the model.



ImageInput [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model accepts image content blocks.

Supported bool

Whether this capability is supported by the model.



PDFInput [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model accepts PDF content blocks.

Supported bool

Whether this capability is supported by the model.



ServerTools [ServerToolsCapability](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether this model supports the web search and code execution server tools. `supported` is true when the model supports at least one of the tools. A supported tool can still be rejected for your organization, for example when an admin has turned web search off.



CodeExecution [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model supports the code execution tool: true when the model supports at least one version of the tool, not necessarily every version.

Supported bool

Whether this capability is supported by the model.

Supported bool

Whether this capability is supported by the model.



WebSearch [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model supports the web search tool: true when the model supports at least one version of the tool, not necessarily every version.

Supported bool

Whether this capability is supported by the model.



StructuredOutputs [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model supports structured output / JSON mode / strict tool schemas.

Supported bool

Whether this capability is supported by the model.



Thinking [ThinkingCapability](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Thinking capability and supported type configurations.

Supported bool

Whether this capability is supported by the model.



Types [ThinkingTypes](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Supported thinking type configurations.



Adaptive [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model accepts thinking with type 'adaptive' (the model decides whether and how much to think).

Supported bool

Whether this capability is supported by the model.



BetweenTools [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model accepts thinking with type 'between\_tools' (thinking turned off, and any short progress updates the model writes between tool calls come back as thinking blocks). False exactly when a request that sends it gets a 400 from this model. A request that sends 'between\_tools' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

Supported bool

Whether this capability is supported by the model.



Disabled [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model accepts thinking with type 'disabled' (thinking turned off). False exactly when a request that sends it gets a 400 from this model. True on a model that does not support thinking. A request that sends 'disabled' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

Supported bool

Whether this capability is supported by the model.



Enabled [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model accepts thinking with type 'enabled' (extended thinking with a caller-set `budget_tokens`).

Supported bool

Whether this capability is supported by the model.



type ModelInfo struct { Type: "model"; ID; Capabilities; /\* 8 more \*/ }



Type Model

Object type.

For Models, this is always `"model"`.

defaultmodel

ID string

Unique model identifier.



Capabilities [ModelCapabilities](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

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

Lifecycle ModelInfoLifecycle

The model's current lifecycle stage.

- `active`: The model is available for use, open to new adopters, and not scheduled for retirement.
- `deprecated`: The model remains callable for organizations with existing access, but is headed for retirement and closed to new adopters.
- `retired`: The model is no longer available for use; inference requests naming it fail. It remains in the catalogue as the historical record of its retirement.

defaultactive

One of the following:

const ModelInfoLifecycleActive ModelInfoLifecycle = "active"

const ModelInfoLifecycleDeprecated ModelInfoLifecycle = "deprecated"

const ModelInfoLifecycleRetired ModelInfoLifecycle = "retired"



Line [ModelLine](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

The model line this model belongs to, such as `opus` for both Claude Opus 4.5 and Claude Opus 4.6. More lines may be added. `null` when the model belongs to no line; do not infer a line from the `id`.

One of the following:

const ModelLineHaiku [ModelLine](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01) = "haiku"

const ModelLineSonnet [ModelLine](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01) = "sonnet"

const ModelLineOpus [ModelLine](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01) = "opus"

const ModelLineFable [ModelLine](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01) = "fable"

const ModelLineMythos [ModelLine](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01) = "mythos"

MaxInputTokens int64

Maximum input context window size in tokens for this model.

MaxTokens int64

Maximum value for the `max_tokens` parameter when using this model.



RetiresAt Time

RFC 3339 datetime string representing the model's currently scheduled retirement date. The schedule can be revised until retirement occurs; `null` while the model is `active` or while no retirement is scheduled. A past date on a `deprecated` model means retirement is overdue, not that it has occurred: `lifecycle` is the retirement signal.

formatdate-time



type ModelLine string

A Claude model line, such as `opus` or `sonnet`. More lines may be added as new values.

One of the following:

const ModelLineHaiku [ModelLine](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01) = "haiku"

const ModelLineSonnet [ModelLine](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01) = "sonnet"

const ModelLineOpus [ModelLine](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01) = "opus"

const ModelLineFable [ModelLine](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01) = "fable"

const ModelLineMythos [ModelLine](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01) = "mythos"



type ServerToolsCapability struct { CodeExecution; Supported; WebSearch }

Web search and code execution tool support, with one entry per tool.



CodeExecution [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model supports the code execution tool: true when the model supports at least one version of the tool, not necessarily every version.

Supported bool

Whether this capability is supported by the model.

Supported bool

Whether this capability is supported by the model.



WebSearch [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model supports the web search tool: true when the model supports at least one version of the tool, not necessarily every version.

Supported bool

Whether this capability is supported by the model.



type ThinkingCapability struct { Supported; Types }

Thinking capability details.

Supported bool

Whether this capability is supported by the model.



Types [ThinkingTypes](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Supported thinking type configurations.



Adaptive [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model accepts thinking with type 'adaptive' (the model decides whether and how much to think).

Supported bool

Whether this capability is supported by the model.



BetweenTools [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model accepts thinking with type 'between\_tools' (thinking turned off, and any short progress updates the model writes between tool calls come back as thinking blocks). False exactly when a request that sends it gets a 400 from this model. A request that sends 'between\_tools' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

Supported bool

Whether this capability is supported by the model.



Disabled [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model accepts thinking with type 'disabled' (thinking turned off). False exactly when a request that sends it gets a 400 from this model. True on a model that does not support thinking. A request that sends 'disabled' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

Supported bool

Whether this capability is supported by the model.



Enabled [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model accepts thinking with type 'enabled' (extended thinking with a caller-set `budget_tokens`).

Supported bool

Whether this capability is supported by the model.



type ThinkingTypes struct { Adaptive; BetweenTools; Disabled; Enabled }

Which `thinking.type` values the model accepts on requests. Read each key on its own: for example, `enabled` can be false while `disabled` is true.



Adaptive [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model accepts thinking with type 'adaptive' (the model decides whether and how much to think).

Supported bool

Whether this capability is supported by the model.



BetweenTools [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model accepts thinking with type 'between\_tools' (thinking turned off, and any short progress updates the model writes between tool calls come back as thinking blocks). False exactly when a request that sends it gets a 400 from this model. A request that sends 'between\_tools' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

Supported bool

Whether this capability is supported by the model.



Disabled [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model accepts thinking with type 'disabled' (thinking turned off). False exactly when a request that sends it gets a 400 from this model. True on a model that does not support thinking. A request that sends 'disabled' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

Supported bool

Whether this capability is supported by the model.



Enabled [CapabilitySupport](https://platform.claude.com/docs/en/api/go/models?version=2023-06-01)

Whether the model accepts thinking with type 'enabled' (extended thinking with a caller-set `budget_tokens`).

Supported bool

Whether this capability is supported by the model.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fmodels+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
