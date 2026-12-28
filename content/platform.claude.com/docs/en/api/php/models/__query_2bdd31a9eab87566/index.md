# Models

API versionAPI version: 2023-06-01

LanguageLanguage: PHP

StabilityStability: Stable



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/php/models).

##### Endpoints

##### [List Models](https://platform.claude.com/docs/en/api/php/models/list?version=2023-06-01)

$client->models->list(?string afterID, ?string beforeID, ?list<Lifecycle> lifecycle, ?int limit, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas, ?string workspaceID): Page<[ModelInfo](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01)>

GET/v1/models

List available models.

##### [Get a Model](https://platform.claude.com/docs/en/api/php/models/retrieve?version=2023-06-01)

$client->models->retrieve(string modelID, ?list<[AnthropicBeta](https://platform.claude.com/docs/en/api/php/beta?version=2023-06-01)> betas, ?string workspaceID): [ModelInfo](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01)

GET/v1/models/{model\_id}

Get a specific model.

##### Models



class [CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) { $supported; }

bool supported

Whether this capability is supported by the model.



class [ContextManagementCapability](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) { $clearThinking20251015; $clearToolUses20250919; $compact20260112; $supported; }

?[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) clearThinking20251015

Whether the clear\_thinking\_20251015 strategy is supported.

?[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) clearToolUses20250919

Whether the clear\_tool\_uses\_20250919 strategy is supported.

?[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) compact20260112

Whether the compact\_20260112 strategy is supported.

bool supported

Whether this capability is supported by the model.



class [EffortCapability](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) { $high; $low; $max; /\* 3 more \*/ }

[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) high

Whether the model supports high effort level.

[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) low

Whether the model supports low effort level.

[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) max

Whether the model supports max effort level.

[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) medium

Whether the model supports medium effort level.

bool supported

Whether this capability is supported by the model.

?[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) xhigh

Whether the model supports xhigh effort level.



class [ModelCapabilities](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) { $batch; $citations; $codeExecution; /\* 7 more \*/ }

[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) batch

Whether the model supports the Batch API.

[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) citations

Whether the model supports citation generation.

[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) codeExecution

Whether code that the model runs in the code execution tool can call the request's other tools, as in programmatic tool calling and dynamic filtering for web search and web fetch. Support for the code execution tool itself is in `server_tools.code_execution`.

[ContextManagementCapability](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) contextManagement

Context management support and available strategies.

[EffortCapability](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) effort

Effort (reasoning\_effort) support and available levels.

[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) imageInput

Whether the model accepts image content blocks.

[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) pdfInput

Whether the model accepts PDF content blocks.

[ServerToolsCapability](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) serverTools

Whether this model supports the web search and code execution server tools. `supported` is true when the model supports at least one of the tools. A supported tool can still be rejected for your organization, for example when an admin has turned web search off.

[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) structuredOutputs

Whether the model supports structured output / JSON mode / strict tool schemas.

[ThinkingCapability](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) thinking

Thinking capability and supported type configurations.



class [ModelInfo](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) { $type = 'model'; $id; $capabilities; /\* 8 more \*/ }



"model" type

Object type.

For Models, this is always `"model"`.

string id

Unique model identifier.

?[ModelCapabilities](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) capabilities

Object mapping capability names to their support details. Keys are always present for all known capabilities.

\Datetime createdAt

RFC 3339 datetime string representing the time at which the model was released. May be set to an epoch value if the release date is unknown.

?\Datetime deprecatedAt

RFC 3339 datetime string representing the time of the model's most recent deprecation. Populated for `deprecated` and `retired` models; `null` while the model is `active`.

string displayName

A human-readable name for the model.



Lifecycle lifecycle

The model's current lifecycle stage.

- `active`: The model is available for use, open to new adopters, and not scheduled for retirement.
- `deprecated`: The model remains callable for organizations with existing access, but is headed for retirement and closed to new adopters.
- `retired`: The model is no longer available for use; inference requests naming it fail. It remains in the catalogue as the historical record of its retirement.

?[ModelLine](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) line

The model line this model belongs to, such as `opus` for both Claude Opus 4.5 and Claude Opus 4.6. More lines may be added. `null` when the model belongs to no line; do not infer a line from the `id`.

?int maxInputTokens

Maximum input context window size in tokens for this model.

?int maxTokens

Maximum value for the `max_tokens` parameter when using this model.

?\Datetime retiresAt

RFC 3339 datetime string representing the model's currently scheduled retirement date. The schedule can be revised until retirement occurs; `null` while the model is `active` or while no retirement is scheduled. A past date on a `deprecated` model means retirement is overdue, not that it has occurred: `lifecycle` is the retirement signal.



enum [ModelLine](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01)

One of the following:

"haiku"

"sonnet"

"opus"

"fable"

"mythos"



class [ServerToolsCapability](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) { $codeExecution; $supported; $webSearch; }

[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) codeExecution

Whether the model supports the code execution tool: true when the model supports at least one version of the tool, not necessarily every version.

bool supported

Whether this capability is supported by the model.

[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) webSearch

Whether the model supports the web search tool: true when the model supports at least one version of the tool, not necessarily every version.



class [ThinkingCapability](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) { $supported; $types; }

bool supported

Whether this capability is supported by the model.

[ThinkingTypes](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) types

Supported thinking type configurations.



class [ThinkingTypes](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) { $adaptive; $betweenTools; $disabled; $enabled; }

[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) adaptive

Whether the model accepts thinking with type 'adaptive' (the model decides whether and how much to think).

[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) betweenTools

Whether the model accepts thinking with type 'between\_tools' (thinking turned off, and any short progress updates the model writes between tool calls come back as thinking blocks). False exactly when a request that sends it gets a 400 from this model. A request that sends 'between\_tools' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) disabled

Whether the model accepts thinking with type 'disabled' (thinking turned off). False exactly when a request that sends it gets a 400 from this model. True on a model that does not support thinking. A request that sends 'disabled' can still be rejected for another reason, such as an effort level the model does not allow with thinking off.

[CapabilitySupport](https://platform.claude.com/docs/en/api/php/models?version=2023-06-01) enabled

Whether the model accepts thinking with type 'enabled' (extended thinking with a caller-set `budget_tokens`).

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fphp%2Fmodels+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
