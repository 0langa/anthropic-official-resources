# Models

API versionAPI version: 2023-06-01

LanguageLanguage: Java

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/java/models).

##### Endpoints

##### [List Models](https://platform.claude.com/docs/en/api/java/models/list?version=2023-06-01)

ModelListPage models().list(params = ModelListParams.none(), requestOptions = RequestOptions.none())

GET/v1/models

List available models.

##### [Get a Model](https://platform.claude.com/docs/en/api/java/models/retrieve?version=2023-06-01)

[ModelInfo](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) models().retrieve(params = ModelRetrieveParams.none(), requestOptions = RequestOptions.none())

GET/v1/models/{model\_id}

Get a specific model.

##### Models



class CapabilitySupport { supported; }

Indicates whether a capability is supported.

boolean supported

Whether this capability is supported by the model.



class ContextManagementCapability { clearThinking20251015; clearToolUses20250919; compact20260112; supported; }

Context management capability details.



Optional<[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01)> clearThinking20251015

Whether the clear\_thinking\_20251015 strategy is supported.

boolean supported

Whether this capability is supported by the model.



Optional<[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01)> clearToolUses20250919

Whether the clear\_tool\_uses\_20250919 strategy is supported.

boolean supported

Whether this capability is supported by the model.



Optional<[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01)> compact20260112

Whether the compact\_20260112 strategy is supported.

boolean supported

Whether this capability is supported by the model.

boolean supported

Whether this capability is supported by the model.



class EffortCapability { high; low; max; /\* 3 more \*/ }

Effort (reasoning\_effort) capability details.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) high

Whether the model supports high effort level.

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) low

Whether the model supports low effort level.

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) max

Whether the model supports max effort level.

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) medium

Whether the model supports medium effort level.

boolean supported

Whether this capability is supported by the model.

boolean supported

Whether this capability is supported by the model.



Optional<[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01)> xhigh

Whether the model supports xhigh effort level.

boolean supported

Whether this capability is supported by the model.



class ModelCapabilities { batch; citations; codeExecution; /\* 7 more \*/ }

Model capability information.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) batch

Whether the model supports the Batch API.

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) citations

Whether the model supports citation generation.

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) codeExecution

Whether code that the model runs in the code execution tool can call the request's other tools, as in programmatic tool calling and dynamic filtering for web search and web fetch. Support for the code execution tool itself is in `server_tools.code_execution`.

boolean supported

Whether this capability is supported by the model.



[ContextManagementCapability](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) contextManagement

Context management support and available strategies.



Optional<[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01)> clearThinking20251015

Whether the clear\_thinking\_20251015 strategy is supported.

boolean supported

Whether this capability is supported by the model.



Optional<[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01)> clearToolUses20250919

Whether the clear\_tool\_uses\_20250919 strategy is supported.

boolean supported

Whether this capability is supported by the model.



Optional<[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01)> compact20260112

Whether the compact\_20260112 strategy is supported.

boolean supported

Whether this capability is supported by the model.

boolean supported

Whether this capability is supported by the model.



[EffortCapability](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) effort

Effort (reasoning\_effort) support and available levels.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) high

Whether the model supports high effort level.

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) low

Whether the model supports low effort level.

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) max

Whether the model supports max effort level.

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) medium

Whether the model supports medium effort level.

boolean supported

Whether this capability is supported by the model.

boolean supported

Whether this capability is supported by the model.



Optional<[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01)> xhigh

Whether the model supports xhigh effort level.

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) imageInput

Whether the model accepts image content blocks.

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) pdfInput

Whether the model accepts PDF content blocks.

boolean supported

Whether this capability is supported by the model.



[ServerToolsCapability](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) serverTools

Whether this model supports the web search and code execution server tools. `supported` is true when the model supports at least one of the tools. A supported tool can still be rejected for your organization, for example when an admin has turned web search off.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) codeExecution

Whether the model supports the code execution tool: true when the model supports at least one version of the tool, not necessarily every version.

boolean supported

Whether this capability is supported by the model.

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) webSearch

Whether the model supports the web search tool: true when the model supports at least one version of the tool, not necessarily every version.

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) structuredOutputs

Whether the model supports structured output / JSON mode / strict tool schemas.

boolean supported

Whether this capability is supported by the model.



[ThinkingCapability](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) thinking

Thinking capability and supported type configurations.

boolean supported

Whether this capability is supported by the model.



[ThinkingTypes](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) types

Supported thinking type configurations.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) adaptive

Whether the model accepts thinking with type 'adaptive' (the model decides whether and how much to think).

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) betweenTools

Whether the model accepts thinking with type 'between\_tools' (thinking turned off, and any short progress updates the model writes between tool calls come back as thinking blocks). False exactly when a request that sends it gets a 400 from this model. A request that sends 'between\_tools' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) disabled

Whether the model accepts thinking with type 'disabled' (thinking turned off). False exactly when a request that sends it gets a 400 from this model. True on a model that does not support thinking. A request that sends 'disabled' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) enabled

Whether the model accepts thinking with type 'enabled' (extended thinking with a caller-set `budget_tokens`).

boolean supported

Whether this capability is supported by the model.



class ModelInfo { type = "model"; id; capabilities; /\* 8 more \*/ }



JsonValue type = "model"

Object type.

For Models, this is always `"model"`.

String id

Unique model identifier.



Optional<[ModelCapabilities](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01)> capabilities

Object mapping capability names to their support details. Keys are always present for all known capabilities.



OffsetDateTime createdAt

RFC 3339 datetime string representing the time at which the model was released. May be set to an epoch value if the release date is unknown.

formatdate-time



Optional<OffsetDateTime> deprecatedAt

RFC 3339 datetime string representing the time of the model's most recent deprecation. Populated for `deprecated` and `retired` models; `null` while the model is `active`.

formatdate-time

String displayName

A human-readable name for the model.



Lifecycle lifecycle

The model's current lifecycle stage.

- `active`: The model is available for use, open to new adopters, and not scheduled for retirement.
- `deprecated`: The model remains callable for organizations with existing access, but is headed for retirement and closed to new adopters.
- `retired`: The model is no longer available for use; inference requests naming it fail. It remains in the catalogue as the historical record of its retirement.

One of the following:

ACTIVE("active")

DEPRECATED("deprecated")

RETIRED("retired")



Optional<[ModelLine](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01)> line

The model line this model belongs to, such as `opus` for both Claude Opus 4.5 and Claude Opus 4.6. More lines may be added. `null` when the model belongs to no line; do not infer a line from the `id`.

One of the following:

HAIKU("haiku")

SONNET("sonnet")

OPUS("opus")

FABLE("fable")

MYTHOS("mythos")

Optional<Long> maxInputTokens

Maximum input context window size in tokens for this model.

Optional<Long> maxTokens

Maximum value for the `max_tokens` parameter when using this model.



Optional<OffsetDateTime> retiresAt

RFC 3339 datetime string representing the model's currently scheduled retirement date. The schedule can be revised until retirement occurs; `null` while the model is `active` or while no retirement is scheduled. A past date on a `deprecated` model means retirement is overdue, not that it has occurred: `lifecycle` is the retirement signal.

formatdate-time



enum ModelLine

A Claude model line, such as `opus` or `sonnet`. More lines may be added as new values.

HAIKU("haiku")

SONNET("sonnet")

OPUS("opus")

FABLE("fable")

MYTHOS("mythos")



class ServerToolsCapability { codeExecution; supported; webSearch; }

Web search and code execution tool support, with one entry per tool.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) codeExecution

Whether the model supports the code execution tool: true when the model supports at least one version of the tool, not necessarily every version.

boolean supported

Whether this capability is supported by the model.

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) webSearch

Whether the model supports the web search tool: true when the model supports at least one version of the tool, not necessarily every version.

boolean supported

Whether this capability is supported by the model.



class ThinkingCapability { supported; types; }

Thinking capability details.

boolean supported

Whether this capability is supported by the model.



[ThinkingTypes](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) types

Supported thinking type configurations.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) adaptive

Whether the model accepts thinking with type 'adaptive' (the model decides whether and how much to think).

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) betweenTools

Whether the model accepts thinking with type 'between\_tools' (thinking turned off, and any short progress updates the model writes between tool calls come back as thinking blocks). False exactly when a request that sends it gets a 400 from this model. A request that sends 'between\_tools' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) disabled

Whether the model accepts thinking with type 'disabled' (thinking turned off). False exactly when a request that sends it gets a 400 from this model. True on a model that does not support thinking. A request that sends 'disabled' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) enabled

Whether the model accepts thinking with type 'enabled' (extended thinking with a caller-set `budget_tokens`).

boolean supported

Whether this capability is supported by the model.



class ThinkingTypes { adaptive; betweenTools; disabled; enabled; }

Which `thinking.type` values the model accepts on requests. Read each key on its own: for example, `enabled` can be false while `disabled` is true.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) adaptive

Whether the model accepts thinking with type 'adaptive' (the model decides whether and how much to think).

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) betweenTools

Whether the model accepts thinking with type 'between\_tools' (thinking turned off, and any short progress updates the model writes between tool calls come back as thinking blocks). False exactly when a request that sends it gets a 400 from this model. A request that sends 'between\_tools' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) disabled

Whether the model accepts thinking with type 'disabled' (thinking turned off). False exactly when a request that sends it gets a 400 from this model. True on a model that does not support thinking. A request that sends 'disabled' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

boolean supported

Whether this capability is supported by the model.



[CapabilitySupport](https://platform.claude.com/docs/en/api/java/models?version=2023-06-01) enabled

Whether the model accepts thinking with type 'enabled' (extended thinking with a caller-set `budget_tokens`).

boolean supported

Whether this capability is supported by the model.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fjava%2Fmodels+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
