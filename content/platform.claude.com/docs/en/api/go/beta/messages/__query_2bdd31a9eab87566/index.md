# Messages

API versionAPI version: 2023-06-01

LanguageLanguage: Go

StabilityStability: Beta



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/beta/messages).

##### Endpoints

##### [Create a Message](https://platform.claude.com/docs/en/api/go/beta/messages/create?version=2023-06-01)

client.Beta.Messages.New(ctx, params) (\*[BetaMessage](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01), error)

POST/v1/messages

Send a structured list of input messages with text and/or image content, and the model will generate the next message in the conversation.

##### [Count tokens in a Message](https://platform.claude.com/docs/en/api/go/beta/messages/count_tokens?version=2023-06-01)

client.Beta.Messages.CountTokens(ctx, params) (\*[BetaMessageTokensCount](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01), error)

POST/v1/messages/count\_tokens

Count the number of tokens in a Message.

##### Models



type BetaAdvisorMessageIterationUsage struct { Type: "advisor\_message"; CacheCreation; CacheCreationInputTokens; /\* 4 more \*/ }

Token usage for an advisor sub-inference iteration.



Type AdvisorMessage

Usage for an advisor sub-inference iteration

defaultadvisor\_message



CacheCreation [BetaCacheCreation](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Breakdown of cached tokens by TTL



Ephemeral1hInputTokens int64

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



Ephemeral5mInputTokens int64

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0



CacheCreationInputTokens int64

The number of input tokens used to create the cache entry.

default0

minimum0



CacheReadInputTokens int64

The number of input tokens read from the cache.

default0

minimum0



InputTokens int64

The number of input tokens which were used.

minimum0



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

const ModelClaudeHaiku5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-5-5"

Fastest model for high-volume, real-time tasks

const ModelClaudeSonnet5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5-5"

Efficient model for coding and agents

const ModelClaudeFable5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5-1"

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

const ModelClaudeOpus5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5-5"

Powerful intelligence for coding, knowledge work, and long-running agents

const ModelClaudeMythos5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5-1"

Our most capable model for cybersecurity and biology research, available through trusted access programs

const ModelClaudeSonnet5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5"

Efficient model for coding and agents

const ModelClaudeFable5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5"

Next generation of intelligence for the hardest knowledge work and coding problems

const ModelClaudeMythos5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5"

Most capable model for cybersecurity and biology research

const ModelClaudeOpus5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_8 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-8"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_7 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-7"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-6"

Powerful intelligence for long-running agents and coding

const ModelClaudeSonnet4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-6"

Best combination of speed and intelligence

const ModelClaudeHaiku4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5"

const ModelClaudeHaiku4\_5\_20251001 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5-20251001"

const ModelClaudeOpus4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_5\_20251101 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5-20251101"

Powerful intelligence for long-running agents and coding



const ModelClaudeMythosPreview [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-preview"⁠Deprecated

New class of intelligence, strongest in coding and cybersecurity

Will reach end-of-life on June 30, 2026. Please migrate to claude-mythos-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5\_20250929 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5-20250929"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



OutputTokens int64

The number of output tokens which were used.

minimum0



type BetaAdvisorRedactedResultBlock struct { Type: "advisor\_redacted\_result"; EncryptedContent; StopReason }



Type AdvisorRedactedResult

defaultadvisor\_redacted\_result

EncryptedContent string

Opaque blob containing the advisor's output. Round-trip verbatim; do not inspect or modify.

StopReason string

The advisor sub-inference's stop reason (same values as the top-level message `stop_reason`).



type BetaAdvisorRedactedResultBlockParam struct { Type: "advisor\_redacted\_result"; EncryptedContent; StopReason }

Type AdvisorRedactedResult

EncryptedContent string

Opaque blob produced by a prior response; must be round-tripped verbatim.

StopReason string Optional



type BetaAdvisorResultBlock struct { Type: "advisor\_result"; StopReason; Text }



Type AdvisorResult

defaultadvisor\_result

StopReason string

The advisor sub-inference's stop reason (same values as the top-level message `stop_reason`). `max_tokens` indicates the advisor's output was truncated at the tool's `max_tokens` value or the advisor model's policy cap.

Text string



type BetaAdvisorResultBlockParam struct { Type: "advisor\_result"; Text; StopReason }

Type AdvisorResult

Text string

StopReason string Optional



type BetaAdvisorTool20260301 struct { Type: "advisor\_20260301"; Model; Name; /\* 7 more \*/ }

Type Advisor20260301



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



Name Advisor

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Caching [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Caching for the advisor's own prompt. When set, each advisor call writes a cache entry at the given TTL so subsequent calls in the same conversation read the stable prefix. When omitted, the advisor prompt is not cached.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



MaxTokens int64 Optional

Bounds the advisor's total output (thinking + text) per call. When the advisor hits this cap, the returned advisor\_result or advisor\_redacted\_result block carries stop\_reason='max\_tokens', and a truncation note is appended to the advice text the worker model sees (inside the encrypted blob in redacted mode). When set, the server also emits a remaining-tokens budget block in the advisor's prompt so the advisor self-shapes toward the cap. When omitted, the advisor model's default output cap applies and no budget block is emitted.

minimum1024



MaxUses int64 Optional

Maximum number of times the tool can be used in the API request.

minimum1

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaAdvisorToolResultBlock struct { Type: "advisor\_tool\_result"; Content; ToolUseID }



Type AdvisorToolResult

defaultadvisor\_tool\_result



Content BetaAdvisorToolResultBlockContentUnion

One of the following:



type BetaAdvisorToolResultError struct { Type: "advisor\_tool\_result\_error"; ErrorCode }



Type AdvisorToolResultError

defaultadvisor\_tool\_result\_error



ErrorCode BetaAdvisorToolResultErrorErrorCode

One of the following:

const BetaAdvisorToolResultErrorErrorCodeMaxUsesExceeded BetaAdvisorToolResultErrorErrorCode = "max\_uses\_exceeded"

const BetaAdvisorToolResultErrorErrorCodePromptTooLong BetaAdvisorToolResultErrorErrorCode = "prompt\_too\_long"

const BetaAdvisorToolResultErrorErrorCodeTooManyRequests BetaAdvisorToolResultErrorErrorCode = "too\_many\_requests"

const BetaAdvisorToolResultErrorErrorCodeOverloaded BetaAdvisorToolResultErrorErrorCode = "overloaded"

const BetaAdvisorToolResultErrorErrorCodeUnavailable BetaAdvisorToolResultErrorErrorCode = "unavailable"

const BetaAdvisorToolResultErrorErrorCodeExecutionTimeExceeded BetaAdvisorToolResultErrorErrorCode = "execution\_time\_exceeded"

const BetaAdvisorToolResultErrorErrorCodeModelNotFound BetaAdvisorToolResultErrorErrorCode = "model\_not\_found"



type BetaAdvisorResultBlock struct { Type: "advisor\_result"; StopReason; Text }



Type AdvisorResult

defaultadvisor\_result

StopReason string

The advisor sub-inference's stop reason (same values as the top-level message `stop_reason`). `max_tokens` indicates the advisor's output was truncated at the tool's `max_tokens` value or the advisor model's policy cap.

Text string



type BetaAdvisorRedactedResultBlock struct { Type: "advisor\_redacted\_result"; EncryptedContent; StopReason }



Type AdvisorRedactedResult

defaultadvisor\_redacted\_result

EncryptedContent string

Opaque blob containing the advisor's output. Round-trip verbatim; do not inspect or modify.

StopReason string

The advisor sub-inference's stop reason (same values as the top-level message `stop_reason`).



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaAdvisorToolResultBlockParam struct { Type: "advisor\_tool\_result"; Content; ToolUseID; CacheControl }

Type AdvisorToolResult



Content BetaAdvisorToolResultBlockParamContentUnion

One of the following:



type BetaAdvisorToolResultErrorParam struct { Type: "advisor\_tool\_result\_error"; ErrorCode }

Type AdvisorToolResultError



ErrorCode BetaAdvisorToolResultErrorParamErrorCode

One of the following:

const BetaAdvisorToolResultErrorParamErrorCodeMaxUsesExceeded BetaAdvisorToolResultErrorParamErrorCode = "max\_uses\_exceeded"

const BetaAdvisorToolResultErrorParamErrorCodePromptTooLong BetaAdvisorToolResultErrorParamErrorCode = "prompt\_too\_long"

const BetaAdvisorToolResultErrorParamErrorCodeTooManyRequests BetaAdvisorToolResultErrorParamErrorCode = "too\_many\_requests"

const BetaAdvisorToolResultErrorParamErrorCodeOverloaded BetaAdvisorToolResultErrorParamErrorCode = "overloaded"

const BetaAdvisorToolResultErrorParamErrorCodeUnavailable BetaAdvisorToolResultErrorParamErrorCode = "unavailable"

const BetaAdvisorToolResultErrorParamErrorCodeExecutionTimeExceeded BetaAdvisorToolResultErrorParamErrorCode = "execution\_time\_exceeded"

const BetaAdvisorToolResultErrorParamErrorCodeModelNotFound BetaAdvisorToolResultErrorParamErrorCode = "model\_not\_found"



type BetaAdvisorResultBlockParam struct { Type: "advisor\_result"; Text; StopReason }

Type AdvisorResult

Text string

StopReason string Optional



type BetaAdvisorRedactedResultBlockParam struct { Type: "advisor\_redacted\_result"; EncryptedContent; StopReason }

Type AdvisorRedactedResult

EncryptedContent string

Opaque blob produced by a prior response; must be round-tripped verbatim.

StopReason string Optional



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaAdvisorToolResultError struct { Type: "advisor\_tool\_result\_error"; ErrorCode }



Type AdvisorToolResultError

defaultadvisor\_tool\_result\_error



ErrorCode BetaAdvisorToolResultErrorErrorCode

One of the following:

const BetaAdvisorToolResultErrorErrorCodeMaxUsesExceeded BetaAdvisorToolResultErrorErrorCode = "max\_uses\_exceeded"

const BetaAdvisorToolResultErrorErrorCodePromptTooLong BetaAdvisorToolResultErrorErrorCode = "prompt\_too\_long"

const BetaAdvisorToolResultErrorErrorCodeTooManyRequests BetaAdvisorToolResultErrorErrorCode = "too\_many\_requests"

const BetaAdvisorToolResultErrorErrorCodeOverloaded BetaAdvisorToolResultErrorErrorCode = "overloaded"

const BetaAdvisorToolResultErrorErrorCodeUnavailable BetaAdvisorToolResultErrorErrorCode = "unavailable"

const BetaAdvisorToolResultErrorErrorCodeExecutionTimeExceeded BetaAdvisorToolResultErrorErrorCode = "execution\_time\_exceeded"

const BetaAdvisorToolResultErrorErrorCodeModelNotFound BetaAdvisorToolResultErrorErrorCode = "model\_not\_found"



type BetaAdvisorToolResultErrorParam struct { Type: "advisor\_tool\_result\_error"; ErrorCode }

Type AdvisorToolResultError



ErrorCode BetaAdvisorToolResultErrorParamErrorCode

One of the following:

const BetaAdvisorToolResultErrorParamErrorCodeMaxUsesExceeded BetaAdvisorToolResultErrorParamErrorCode = "max\_uses\_exceeded"

const BetaAdvisorToolResultErrorParamErrorCodePromptTooLong BetaAdvisorToolResultErrorParamErrorCode = "prompt\_too\_long"

const BetaAdvisorToolResultErrorParamErrorCodeTooManyRequests BetaAdvisorToolResultErrorParamErrorCode = "too\_many\_requests"

const BetaAdvisorToolResultErrorParamErrorCodeOverloaded BetaAdvisorToolResultErrorParamErrorCode = "overloaded"

const BetaAdvisorToolResultErrorParamErrorCodeUnavailable BetaAdvisorToolResultErrorParamErrorCode = "unavailable"

const BetaAdvisorToolResultErrorParamErrorCodeExecutionTimeExceeded BetaAdvisorToolResultErrorParamErrorCode = "execution\_time\_exceeded"

const BetaAdvisorToolResultErrorParamErrorCodeModelNotFound BetaAdvisorToolResultErrorParamErrorCode = "model\_not\_found"



type BetaAllThinkingTurnsParam struct { Type: "all" }

Type All



type BetaBase64ImageSourceParam struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte



MediaType BetaBase64ImageSourceMediaType

One of the following:

const BetaBase64ImageSourceMediaTypeImageJPEG BetaBase64ImageSourceMediaType = "image/jpeg"

const BetaBase64ImageSourceMediaTypeImagePNG BetaBase64ImageSourceMediaType = "image/png"

const BetaBase64ImageSourceMediaTypeImageGIF BetaBase64ImageSourceMediaType = "image/gif"

const BetaBase64ImageSourceMediaTypeImageWebP BetaBase64ImageSourceMediaType = "image/webp"



type BetaBase64PDFSource struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte

MediaType ApplicationPDF



type BetaBashCodeExecutionOutputBlock struct { Type: "bash\_code\_execution\_output"; FileID }



Type BashCodeExecutionOutput

defaultbash\_code\_execution\_output

FileID string



type BetaBashCodeExecutionOutputBlockParam struct { Type: "bash\_code\_execution\_output"; FileID }

Type BashCodeExecutionOutput

FileID string



type BetaBashCodeExecutionResultBlock struct { Type: "bash\_code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }



Type BashCodeExecutionResult

defaultbash\_code\_execution\_result



Content [][BetaBashCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



Type BashCodeExecutionOutput

defaultbash\_code\_execution\_output

FileID string

ReturnCode int64

Stderr string

Stdout string



type BetaBashCodeExecutionResultBlockParam struct { Type: "bash\_code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }

Type BashCodeExecutionResult



Content [][BetaBashCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type BashCodeExecutionOutput

FileID string

ReturnCode int64

Stderr string

Stdout string



type BetaBashCodeExecutionToolResultBlock struct { Type: "bash\_code\_execution\_tool\_result"; Content; ToolUseID }



Type BashCodeExecutionToolResult

defaultbash\_code\_execution\_tool\_result



Content BetaBashCodeExecutionToolResultBlockContentUnion

One of the following:



type BetaBashCodeExecutionToolResultError struct { Type: "bash\_code\_execution\_tool\_result\_error"; ErrorCode }



Type BashCodeExecutionToolResultError

defaultbash\_code\_execution\_tool\_result\_error



ErrorCode BetaBashCodeExecutionToolResultErrorErrorCode

One of the following:

const BetaBashCodeExecutionToolResultErrorErrorCodeInvalidToolInput BetaBashCodeExecutionToolResultErrorErrorCode = "invalid\_tool\_input"

const BetaBashCodeExecutionToolResultErrorErrorCodeUnavailable BetaBashCodeExecutionToolResultErrorErrorCode = "unavailable"

const BetaBashCodeExecutionToolResultErrorErrorCodeTooManyRequests BetaBashCodeExecutionToolResultErrorErrorCode = "too\_many\_requests"

const BetaBashCodeExecutionToolResultErrorErrorCodeExecutionTimeExceeded BetaBashCodeExecutionToolResultErrorErrorCode = "execution\_time\_exceeded"

const BetaBashCodeExecutionToolResultErrorErrorCodeOutputFileTooLarge BetaBashCodeExecutionToolResultErrorErrorCode = "output\_file\_too\_large"



type BetaBashCodeExecutionResultBlock struct { Type: "bash\_code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }



Type BashCodeExecutionResult

defaultbash\_code\_execution\_result



Content [][BetaBashCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



Type BashCodeExecutionOutput

defaultbash\_code\_execution\_output

FileID string

ReturnCode int64

Stderr string

Stdout string



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBashCodeExecutionToolResultBlockParam struct { Type: "bash\_code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }

Type BashCodeExecutionToolResult



Content BetaBashCodeExecutionToolResultBlockParamContentUnion

One of the following:



type BetaBashCodeExecutionToolResultErrorParam struct { Type: "bash\_code\_execution\_tool\_result\_error"; ErrorCode }

Type BashCodeExecutionToolResultError



ErrorCode BetaBashCodeExecutionToolResultErrorParamErrorCode

One of the following:

const BetaBashCodeExecutionToolResultErrorParamErrorCodeInvalidToolInput BetaBashCodeExecutionToolResultErrorParamErrorCode = "invalid\_tool\_input"

const BetaBashCodeExecutionToolResultErrorParamErrorCodeUnavailable BetaBashCodeExecutionToolResultErrorParamErrorCode = "unavailable"

const BetaBashCodeExecutionToolResultErrorParamErrorCodeTooManyRequests BetaBashCodeExecutionToolResultErrorParamErrorCode = "too\_many\_requests"

const BetaBashCodeExecutionToolResultErrorParamErrorCodeExecutionTimeExceeded BetaBashCodeExecutionToolResultErrorParamErrorCode = "execution\_time\_exceeded"

const BetaBashCodeExecutionToolResultErrorParamErrorCodeOutputFileTooLarge BetaBashCodeExecutionToolResultErrorParamErrorCode = "output\_file\_too\_large"



type BetaBashCodeExecutionResultBlockParam struct { Type: "bash\_code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }

Type BashCodeExecutionResult



Content [][BetaBashCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type BashCodeExecutionOutput

FileID string

ReturnCode int64

Stderr string

Stdout string



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaBashCodeExecutionToolResultError struct { Type: "bash\_code\_execution\_tool\_result\_error"; ErrorCode }



Type BashCodeExecutionToolResultError

defaultbash\_code\_execution\_tool\_result\_error



ErrorCode BetaBashCodeExecutionToolResultErrorErrorCode

One of the following:

const BetaBashCodeExecutionToolResultErrorErrorCodeInvalidToolInput BetaBashCodeExecutionToolResultErrorErrorCode = "invalid\_tool\_input"

const BetaBashCodeExecutionToolResultErrorErrorCodeUnavailable BetaBashCodeExecutionToolResultErrorErrorCode = "unavailable"

const BetaBashCodeExecutionToolResultErrorErrorCodeTooManyRequests BetaBashCodeExecutionToolResultErrorErrorCode = "too\_many\_requests"

const BetaBashCodeExecutionToolResultErrorErrorCodeExecutionTimeExceeded BetaBashCodeExecutionToolResultErrorErrorCode = "execution\_time\_exceeded"

const BetaBashCodeExecutionToolResultErrorErrorCodeOutputFileTooLarge BetaBashCodeExecutionToolResultErrorErrorCode = "output\_file\_too\_large"



type BetaBashCodeExecutionToolResultErrorParam struct { Type: "bash\_code\_execution\_tool\_result\_error"; ErrorCode }

Type BashCodeExecutionToolResultError



ErrorCode BetaBashCodeExecutionToolResultErrorParamErrorCode

One of the following:

const BetaBashCodeExecutionToolResultErrorParamErrorCodeInvalidToolInput BetaBashCodeExecutionToolResultErrorParamErrorCode = "invalid\_tool\_input"

const BetaBashCodeExecutionToolResultErrorParamErrorCodeUnavailable BetaBashCodeExecutionToolResultErrorParamErrorCode = "unavailable"

const BetaBashCodeExecutionToolResultErrorParamErrorCodeTooManyRequests BetaBashCodeExecutionToolResultErrorParamErrorCode = "too\_many\_requests"

const BetaBashCodeExecutionToolResultErrorParamErrorCodeExecutionTimeExceeded BetaBashCodeExecutionToolResultErrorParamErrorCode = "execution\_time\_exceeded"

const BetaBashCodeExecutionToolResultErrorParamErrorCodeOutputFileTooLarge BetaBashCodeExecutionToolResultErrorParamErrorCode = "output\_file\_too\_large"



type BetaBrowserClickTargetUnion interface{…}

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BetaBrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BetaBrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



type BetaBrowserCloseTabConfig struct { DeferLoading; Enabled }

`close_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserCloseTabInput struct { TabID }

Close the tab with the given tab\_id.

TabID string

The tab to close.



type BetaBrowserCloseTabToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserCloseTabInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Close the tab with the given tab\_id.

TabID string

The tab to close.

Name CloseTab

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BetaBrowserDoubleClickConfig struct { DeferLoading; Enabled }

`double_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserDoubleClickInput struct { Target; Modifiers; TabID }

Double left-click at a viewport coordinate or on an element by reference.



Target [BetaBrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BetaBrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BetaBrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserDoubleClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserDoubleClickInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Double left-click at a viewport coordinate or on an element by reference.



Target [BetaBrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BetaBrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BetaBrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name DoubleClick

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserFileUploadConfig struct { DeferLoading; Enabled }

`file_upload`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserFileUploadInput struct { Target; DocumentIDs; Paths; TabID }

Set the value of a file-input element to one or more files. The target must be an
element reference; at least one of paths or document\_ids is required.



Target [BetaBrowserRefTarget](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



DocumentIDs []string Optional

References to files the harness has staged, for deployments where the browser executor cannot read the caller's filesystem.

minItems1



Paths []string Optional

File paths on the browser executor's filesystem.

minItems1

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserFileUploadToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserFileUploadInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Set the value of a file-input element to one or more files. The target must be an
element reference; at least one of paths or document\_ids is required.



Target [BetaBrowserRefTarget](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



DocumentIDs []string Optional

References to files the harness has staged, for deployments where the browser executor cannot read the caller's filesystem.

minItems1



Paths []string Optional

File paths on the browser executor's filesystem.

minItems1

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name FileUpload

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserFindConfig struct { DeferLoading; Enabled }

`find`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserFindInput struct { Query; TabID }

Find elements matching a natural-language description (e.g. "search bar", "add to
cart button") and return up to 20 matches with element references.

Query string

Natural-language description of the element(s) to find.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserFindToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserFindInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Find elements matching a natural-language description (e.g. "search bar", "add to
cart button") and return up to 20 matches with element references.

Query string

Natural-language description of the element(s) to find.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name Find

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserFormInputConfig struct { DeferLoading; Enabled }

`form_input`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserFormInputInput struct { Target; Value; TabID }

Set the value of a form element (input, textarea, select, checkbox). Use a
boolean for checkboxes, an option value or text for selects.



Target [BetaBrowserRefTarget](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



Value [BetaBrowserFormInputValueUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

The value to set.

One of the following:

string

float64

bool

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserFormInputToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserFormInputInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Set the value of a form element (input, textarea, select, checkbox). Use a
boolean for checkboxes, an option value or text for selects.



Target [BetaBrowserRefTarget](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



Value [BetaBrowserFormInputValueUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

The value to set.

One of the following:

string

float64

bool

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name FormInput

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserFormInputValueUnion interface{…}

One of the following:

string

float64

bool



type BetaBrowserGetPageTextConfig struct { DeferLoading; Enabled }

`get_page_text`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserGetPageTextInput struct { TabID }

Return the page's visible text content as plain text, prioritizing article
content. Suited to articles, documentation, and other text-heavy pages.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserGetPageTextToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserGetPageTextInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Return the page's visible text content as plain text, prioritizing article
content. Suited to articles, documentation, and other text-heavy pages.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name GetPageText

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserHoldKeyConfig struct { DeferLoading; Enabled }

`hold_key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserHoldKeyInput struct { Duration; Text; TabID }

Hold a key or key chord down for a duration, then release it. Uses the same key
names and "+" chord syntax as the key action.



Duration float64

Seconds to hold the key down (maximum 30).

minimum0

maximum30

Text string

The key or chord to hold.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserHoldKeyToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserHoldKeyInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Hold a key or key chord down for a duration, then release it. Uses the same key
names and "+" chord syntax as the key action.



Duration float64

Seconds to hold the key down (maximum 30).

minimum0

maximum30

Text string

The key or chord to hold.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name HoldKey

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserHoverConfig struct { DeferLoading; Enabled }

`hover`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserHoverInput struct { Target; TabID }

Move the cursor to a coordinate or element without clicking.



Target [BetaBrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BetaBrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BetaBrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserHoverToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserHoverInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Move the cursor to a coordinate or element without clicking.



Target [BetaBrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BetaBrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BetaBrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name Hover

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserJavascriptExecConfig struct { DeferLoading; Enabled }

`javascript_exec`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserJavascriptExecInput struct { Text; TabID }

Execute JavaScript in the page context and return the value of the last
expression. The code runs with access to the DOM, `window`, and page variables.
Write the expression you want evaluated — do NOT use `return`.

Text string

JavaScript to execute in the page context.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserJavascriptExecToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserJavascriptExecInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Execute JavaScript in the page context and return the value of the last
expression. The code runs with access to the DOM, `window`, and page variables.
Write the expression you want evaluated — do NOT use `return`.

Text string

JavaScript to execute in the page context.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name JavascriptExec

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserKeyConfig struct { DeferLoading; Enabled }

`key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserKeyInput struct { Text; Repeat; TabID }

Press a key or key chord. Use "+" to combine modifiers with a key (e.g. "ctrl+a",
"cmd+shift+p") and space to sequence presses (e.g. "Backspace Backspace Delete").
Common names like "Return", "Tab", "Escape", "BackSpace" are supported.

Text string

The key, chord, or space-separated sequence to press.



Repeat int64 Optional

Number of times to repeat. Default 1.

minimum1

maximum100

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserKeyToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserKeyInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Press a key or key chord. Use "+" to combine modifiers with a key (e.g. "ctrl+a",
"cmd+shift+p") and space to sequence presses (e.g. "Backspace Backspace Delete").
Common names like "Return", "Tab", "Escape", "BackSpace" are supported.

Text string

The key, chord, or space-separated sequence to press.



Repeat int64 Optional

Number of times to repeat. Default 1.

minimum1

maximum100

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name Key

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserLeftClickConfig struct { DeferLoading; Enabled }

`left_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserLeftClickDragConfig struct { DeferLoading; Enabled }

`left_click_drag`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserLeftClickDragInput struct { From; Target; TabID }

Press at `from`, drag to `target`, release. Both must be coordinate targets.



From [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



Target [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserLeftClickDragToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserLeftClickDragInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Press at `from`, drag to `target`, release. Both must be coordinate targets.



From [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



Target [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name LeftClickDrag

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserLeftClickInput struct { Target; Modifiers; TabID }

Left-click at a viewport coordinate or on an element by reference.



Target [BetaBrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BetaBrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BetaBrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserLeftClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserLeftClickInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Left-click at a viewport coordinate or on an element by reference.



Target [BetaBrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BetaBrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BetaBrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name LeftClick

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserLeftMouseDownConfig struct { DeferLoading; Enabled }

`left_mouse_down`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserLeftMouseDownInput struct { Target; TabID }

Press and hold the left mouse button at a viewport coordinate. Pair with
left\_mouse\_up to perform a custom drag.



Target [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserLeftMouseDownToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserLeftMouseDownInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Press and hold the left mouse button at a viewport coordinate. Pair with
left\_mouse\_up to perform a custom drag.



Target [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name LeftMouseDown

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserLeftMouseUpConfig struct { DeferLoading; Enabled }

`left_mouse_up`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserLeftMouseUpInput struct { Target; TabID }

Release the left mouse button at a viewport coordinate.



Target [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserLeftMouseUpToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserLeftMouseUpInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Release the left mouse button at a viewport coordinate.



Target [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name LeftMouseUp

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserListTabsConfig struct { DeferLoading; Enabled }

`list_tabs`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

type BetaBrowserListTabsInput struct{…}

List all open tabs with each tab's tab\_id, title, and URL.



type BetaBrowserListTabsToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$

Input [BetaBrowserListTabsInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

List all open tabs with each tab's tab\_id, title, and URL.

Name ListTabs

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserMiddleClickConfig struct { DeferLoading; Enabled }

`middle_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserMiddleClickInput struct { Target; Modifiers; TabID }

Middle-click at a viewport coordinate or on an element by reference.



Target [BetaBrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BetaBrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BetaBrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserMiddleClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserMiddleClickInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Middle-click at a viewport coordinate or on an element by reference.



Target [BetaBrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BetaBrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BetaBrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name MiddleClick

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserMouseMoveConfig struct { DeferLoading; Enabled }

`mouse_move`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserMouseMoveInput struct { Target; TabID }

Move the pointer to a viewport coordinate without clicking.



Target [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserMouseMoveToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserMouseMoveInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Move the pointer to a viewport coordinate without clicking.



Target [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name MouseMove

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserNavigateConfig struct { DeferLoading; Enabled }

`navigate`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserNavigateInput struct { URL; TabID }

Navigate to a URL, or go back/forward/reload in history. The protocol may be
omitted (defaults to https://).

URL string

The URL to navigate to, or "back" / "forward" / "reload" for history navigation.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserNavigateToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserNavigateInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Navigate to a URL, or go back/forward/reload in history. The protocol may be
omitted (defaults to https://).

URL string

The URL to navigate to, or "back" / "forward" / "reload" for history navigation.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name Navigate

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserNewTabConfig struct { DeferLoading; Enabled }

`new_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

type BetaBrowserNewTabInput struct{…}

Open a new empty tab and return its tab\_id.



type BetaBrowserNewTabToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$

Input [BetaBrowserNewTabInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Open a new empty tab and return its tab\_id.

Name NewTab

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserReadConsoleConfig struct { DeferLoading; Enabled }

`read_console`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserReadConsoleInput struct { TabID }

Return console output (log entries, errors, warnings) accumulated since the
driver attached to the tab and since the last read, one line per entry. An empty
result does not mean no traffic for a tab that predates attach.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserReadConsoleToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserReadConsoleInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Return console output (log entries, errors, warnings) accumulated since the
driver attached to the tab and since the last read, one line per entry. An empty
result does not mean no traffic for a tab that predates attach.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name ReadConsole

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserReadNetworkConfig struct { DeferLoading; Enabled }

`read_network`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserReadNetworkInput struct { TabID }

Return the network requests (method, URL, status, MIME type, timing) recorded
since the driver attached to the tab and since the last read, one line per entry.
An empty result does not mean no traffic for a tab that predates attach.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserReadNetworkToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserReadNetworkInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Return the network requests (method, URL, status, MIME type, timing) recorded
since the driver attached to the tab and since the last read, one line per entry.
An empty result does not mean no traffic for a tab that predates attach.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name ReadNetwork

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserReadPageConfig struct { DeferLoading; Enabled }

`read_page`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserReadPageFilter string

One of the following:

const BetaBrowserReadPageFilterAll [BetaBrowserReadPageFilter](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "all"

const BetaBrowserReadPageFilterInteractive [BetaBrowserReadPageFilter](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "interactive"



type BetaBrowserReadPageInput struct { Depth; Filter; Ref; TabID }

Return a structured accessibility tree of the page (or the subtree rooted at
`ref`), with element references like [ref\_7] that can be used as targets on later
actions. Output is capped at 50,000 characters — narrow with `ref` or a smaller
`depth` when exceeded.



Depth int64 Optional

Maximum tree depth. Default 15.

minimum1



Filter [BetaBrowserReadPageFilter](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which elements to include. Omitted: every visible element. "interactive": interactive elements only. "all": additionally includes off-viewport elements.

One of the following:

const BetaBrowserReadPageFilterAll [BetaBrowserReadPageFilter](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "all"

const BetaBrowserReadPageFilterInteractive [BetaBrowserReadPageFilter](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "interactive"

Ref string Optional

Element reference to read a subtree from. Omit to read from the page root.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserReadPageToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserReadPageInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Return a structured accessibility tree of the page (or the subtree rooted at
`ref`), with element references like [ref\_7] that can be used as targets on later
actions. Output is capped at 50,000 characters — narrow with `ref` or a smaller
`depth` when exceeded.



Depth int64 Optional

Maximum tree depth. Default 15.

minimum1



Filter [BetaBrowserReadPageFilter](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which elements to include. Omitted: every visible element. "interactive": interactive elements only. "all": additionally includes off-viewport elements.

One of the following:

const BetaBrowserReadPageFilterAll [BetaBrowserReadPageFilter](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "all"

const BetaBrowserReadPageFilterInteractive [BetaBrowserReadPageFilter](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "interactive"

Ref string Optional

Element reference to read a subtree from. Omit to read from the page root.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name ReadPage

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.



type BetaBrowserRightClickConfig struct { DeferLoading; Enabled }

`right_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserRightClickInput struct { Target; Modifiers; TabID }

Right-click at a viewport coordinate or on an element by reference.



Target [BetaBrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BetaBrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BetaBrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserRightClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserRightClickInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Right-click at a viewport coordinate or on an element by reference.



Target [BetaBrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BetaBrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BetaBrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name RightClick

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserScreenshotConfig struct { DeferLoading; Enabled }

`screenshot`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserScreenshotInput struct { TabID }

Capture the current browser viewport.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserScreenshotToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserScreenshotInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Capture the current browser viewport.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name Screenshot

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserScrollConfig struct { DeferLoading; Enabled }

`scroll`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserScrollDirection string

One of the following:

const BetaBrowserScrollDirectionUp [BetaBrowserScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "up"

const BetaBrowserScrollDirectionDown [BetaBrowserScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "down"

const BetaBrowserScrollDirectionLeft [BetaBrowserScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "left"

const BetaBrowserScrollDirectionRight [BetaBrowserScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "right"



type BetaBrowserScrollInput struct { ScrollDirection; Target; ScrollAmount; TabID }

Scroll at a viewport position. `target` must be a coordinate target.



ScrollDirection [BetaBrowserScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:

const BetaBrowserScrollDirectionUp [BetaBrowserScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "up"

const BetaBrowserScrollDirectionDown [BetaBrowserScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "down"

const BetaBrowserScrollDirectionLeft [BetaBrowserScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "left"

const BetaBrowserScrollDirectionRight [BetaBrowserScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "right"



Target [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



ScrollAmount int64 Optional

Scroll-wheel notches (1–10). Default 3.

minimum1

maximum10

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserScrollToConfig struct { DeferLoading; Enabled }

`scroll_to`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserScrollToInput struct { Target; TabID }

Scroll an element into view.



Target [BetaBrowserRefTarget](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserScrollToToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserScrollToInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Scroll an element into view.



Target [BetaBrowserRefTarget](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name ScrollTo

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserScrollToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserScrollInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Scroll at a viewport position. `target` must be a coordinate target.



ScrollDirection [BetaBrowserScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:

const BetaBrowserScrollDirectionUp [BetaBrowserScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "up"

const BetaBrowserScrollDirectionDown [BetaBrowserScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "down"

const BetaBrowserScrollDirectionLeft [BetaBrowserScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "left"

const BetaBrowserScrollDirectionRight [BetaBrowserScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "right"



Target [BetaBrowserCoordinateTarget](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



ScrollAmount int64 Optional

Scroll-wheel notches (1–10). Default 3.

minimum1

maximum10

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name Scroll

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserStateBlockParam struct { Type: "browser\_state"; Tabs; CacheControl; StateChanges }

The caller's browser state after a browser toolset member call —
the full inventory of open tabs, which tab is active, and any side
effects (tabs opened, download state changes) the call produced.

At most one per `tool_result`, only on a non-error result answering a
browser toolset member `tool_use`. The server renders the
model-visible text from it; the model never sees the raw fields.

Type BrowserState



Tabs [][BetaBrowserStateTabEntryParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

All tabs open in the browser after this call — the full inventory, not a delta. May be empty. Whenever non-empty, exactly one entry carries `active: true`.

maxItems100



TabID string

The caller-assigned identifier for this tab, unique within the inventory.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Title string

The title of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The URL of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$

Active bool Optional

Whether this tab is the active tab after this call. Whenever `tabs` is non-empty, exactly one entry is marked `active: true`.



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



StateChanges [][BetaBrowserStateChangeUnionParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Tabs opened and download state changes during this call. "Nothing to report" is expressed by omitting the field, never by an empty list.

minItems1

maxItems200

One of the following:



type BetaBrowserStateChangeTabOpenedParam struct { Type: "tab\_opened"; TabID }

A tab this call's execution opened that remains open at its end —
the creation delta of the `tabs` inventory, not an event log.

Carries only the `tab_id`; the tab's `title` and `url` live on its
`tabs` entry, which must include the same `tab_id`. A tab opened
during a failed call gets no deferred `tab_opened`; it simply appears
in the next result's `tabs` inventory.

Type TabOpened



TabID string

The `tab_id` of the opened tab, present in `tabs`.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BetaBrowserStateChangeDownloadStartedParam struct { Type: "download\_started"; DownloadID; URL }

A file download that started during this call.

Type DownloadStarted



DownloadID string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BetaBrowserStateChangeDownloadCompletedParam struct { Type: "download\_completed"; DownloadID; URL; /\* 2 more \*/ }

A file download that finished during this call, reported with the
same `download_id` as its `download_started` — or without a prior
`download_started`, when the download finished during the call that
started it (at most one state change per `download_id` per result).

Type DownloadCompleted



DownloadID string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Path string Optional

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



SizeBytes int64 Optional

The completed download's size.

minimum0



type BetaBrowserStateChangeDownloadFailedParam struct { Type: "download\_failed"; DownloadID; URL; Error }

A file download that failed — or was cancelled — during this call.

Type DownloadFailed



DownloadID string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Error string Optional

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BetaBrowserStateChangeUnionParam interface{…}

One of the following:



type BetaBrowserStateChangeTabOpenedParam struct { Type: "tab\_opened"; TabID }

A tab this call's execution opened that remains open at its end —
the creation delta of the `tabs` inventory, not an event log.

Carries only the `tab_id`; the tab's `title` and `url` live on its
`tabs` entry, which must include the same `tab_id`. A tab opened
during a failed call gets no deferred `tab_opened`; it simply appears
in the next result's `tabs` inventory.

Type TabOpened



TabID string

The `tab_id` of the opened tab, present in `tabs`.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BetaBrowserStateChangeDownloadStartedParam struct { Type: "download\_started"; DownloadID; URL }

A file download that started during this call.

Type DownloadStarted



DownloadID string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BetaBrowserStateChangeDownloadCompletedParam struct { Type: "download\_completed"; DownloadID; URL; /\* 2 more \*/ }

A file download that finished during this call, reported with the
same `download_id` as its `download_started` — or without a prior
`download_started`, when the download finished during the call that
started it (at most one state change per `download_id` per result).

Type DownloadCompleted



DownloadID string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Path string Optional

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



SizeBytes int64 Optional

The completed download's size.

minimum0



type BetaBrowserStateChangeDownloadFailedParam struct { Type: "download\_failed"; DownloadID; URL; Error }

A file download that failed — or was cancelled — during this call.

Type DownloadFailed



DownloadID string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Error string Optional

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BetaBrowserStateChangeDownloadCompletedParam struct { Type: "download\_completed"; DownloadID; URL; /\* 2 more \*/ }

A file download that finished during this call, reported with the
same `download_id` as its `download_started` — or without a prior
`download_started`, when the download finished during the call that
started it (at most one state change per `download_id` per result).

Type DownloadCompleted



DownloadID string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Path string Optional

Where the executor saved the file, on the executor's filesystem. Only included when another tool in the same environment can read the file at that path.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



SizeBytes int64 Optional

The completed download's size.

minimum0



type BetaBrowserStateChangeDownloadFailedParam struct { Type: "download\_failed"; DownloadID; URL; Error }

A file download that failed — or was cancelled — during this call.

Type DownloadFailed



DownloadID string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Error string Optional

The failure or cancellation detail, when known.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BetaBrowserStateChangeDownloadStartedParam struct { Type: "download\_started"; DownloadID; URL }

A file download that started during this call.

Type DownloadStarted



DownloadID string

The caller-assigned identifier for this download, stable across the state changes reporting it.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The final post-redirect URL the download was served from.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BetaBrowserStateChangeTabOpenedParam struct { Type: "tab\_opened"; TabID }

A tab this call's execution opened that remains open at its end —
the creation delta of the `tabs` inventory, not an event log.

Carries only the `tab_id`; the tab's `title` and `url` live on its
`tabs` entry, which must include the same `tab_id`. A tab opened
during a failed call gets no deferred `tab_opened`; it simply appears
in the next result's `tabs` inventory.

Type TabOpened



TabID string

The `tab_id` of the opened tab, present in `tabs`.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



type BetaBrowserStateTabEntryParam struct { TabID; Title; URL; Active }

One open browser tab reported in a `browser_state` block's `tabs`
inventory.

`tab_id` is the caller-assigned identifier for the tab; `title` and
`url` describe the page the tab is currently showing and may be empty
strings (a blank tab legitimately has both empty). `active` marks the
tab that is active after this call; whenever `tabs` is non-empty,
exactly one entry is marked.



TabID string

The caller-assigned identifier for this tab, unique within the inventory.

minLength1

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



Title string

The title of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$



URL string

The URL of the page the tab is showing. May be empty.

maxLength4096

pattern^[^\x00-\x1f\x7f-\x9f\u2028\u2029]\*$

Active bool Optional

Whether this tab is the active tab after this call. Whenever `tabs` is non-empty, exactly one entry is marked `active: true`.



type BetaBrowserSwitchTabConfig struct { DeferLoading; Enabled }

`switch_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserSwitchTabInput struct { TabID }

Make the tab with the given tab\_id the active tab — the tab that actions without
a tab\_id apply to.

TabID string

The tab to switch to.



type BetaBrowserSwitchTabToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserSwitchTabInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Make the tab with the given tab\_id the active tab — the tab that actions without
a tab\_id apply to.

TabID string

The tab to switch to.

Name SwitchTab

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserToolUseBlockUnion interface{…}

One of the following:



type BetaBrowserNavigateToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserListTabsToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserNewTabToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserSwitchTabToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserCloseTabToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserReadPageToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserGetPageTextToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserReadConsoleToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserReadNetworkToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserFindToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserFormInputToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserFileUploadToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserScrollToToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserScreenshotToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserZoomToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserLeftClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserRightClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserMiddleClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserDoubleClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserTripleClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserHoverToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserLeftClickDragToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserLeftMouseDownToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserLeftMouseUpToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserMouseMoveToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserScrollToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserTypeToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserKeyToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserHoldKeyToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserWaitToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserJavascriptExecToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserToolset20260801 struct { Type: "browser\_toolset\_20260801"; CacheControl; Configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

Type BrowserToolset20260801



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Configs [BetaBrowserToolsetConfigs](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



Type [BetaBrowserTypeConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`type`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



CloseTab [BetaBrowserCloseTabConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`close_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



DoubleClick [BetaBrowserDoubleClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`double_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



FileUpload [BetaBrowserFileUploadConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`file_upload`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Find [BetaBrowserFindConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`find`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



FormInput [BetaBrowserFormInputConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`form_input`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



GetPageText [BetaBrowserGetPageTextConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`get_page_text`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



HoldKey [BetaBrowserHoldKeyConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`hold_key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Hover [BetaBrowserHoverConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`hover`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



JavascriptExec [BetaBrowserJavascriptExecConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`javascript_exec`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Key [BetaBrowserKeyConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClick [BetaBrowserLeftClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClickDrag [BetaBrowserLeftClickDragConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_click_drag`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseDown [BetaBrowserLeftMouseDownConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_mouse_down`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseUp [BetaBrowserLeftMouseUpConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_mouse_up`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ListTabs [BetaBrowserListTabsConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`list_tabs`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MiddleClick [BetaBrowserMiddleClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`middle_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MouseMove [BetaBrowserMouseMoveConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`mouse_move`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Navigate [BetaBrowserNavigateConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`navigate`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



NewTab [BetaBrowserNewTabConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`new_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ReadConsole [BetaBrowserReadConsoleConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`read_console`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ReadNetwork [BetaBrowserReadNetworkConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`read_network`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ReadPage [BetaBrowserReadPageConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`read_page`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



RightClick [BetaBrowserRightClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`right_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Screenshot [BetaBrowserScreenshotConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`screenshot`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Scroll [BetaBrowserScrollConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`scroll`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ScrollTo [BetaBrowserScrollToConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`scroll_to`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



SwitchTab [BetaBrowserSwitchTabConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`switch_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



TripleClick [BetaBrowserTripleClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`triple_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Wait [BetaBrowserWaitConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`wait`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Zoom [BetaBrowserZoomConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`zoom`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserToolsetConfigs struct { Type; CloseTab; DoubleClick; /\* 28 more \*/ }

Per-member configuration for `browser_toolset_20260801`: one
optional field per member tool, keyed by the member name — the same
name the member's `tool_use` blocks carry. Every member is an
accepted key, and a member's defaults apply wherever its key is
absent. Unknown keys are rejected: the field set is this toolset
version's complete member set.



Type [BetaBrowserTypeConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`type`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



CloseTab [BetaBrowserCloseTabConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`close_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



DoubleClick [BetaBrowserDoubleClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`double_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



FileUpload [BetaBrowserFileUploadConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`file_upload`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Find [BetaBrowserFindConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`find`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



FormInput [BetaBrowserFormInputConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`form_input`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



GetPageText [BetaBrowserGetPageTextConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`get_page_text`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



HoldKey [BetaBrowserHoldKeyConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`hold_key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Hover [BetaBrowserHoverConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`hover`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



JavascriptExec [BetaBrowserJavascriptExecConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`javascript_exec`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Key [BetaBrowserKeyConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClick [BetaBrowserLeftClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClickDrag [BetaBrowserLeftClickDragConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_click_drag`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseDown [BetaBrowserLeftMouseDownConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_mouse_down`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseUp [BetaBrowserLeftMouseUpConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_mouse_up`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ListTabs [BetaBrowserListTabsConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`list_tabs`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MiddleClick [BetaBrowserMiddleClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`middle_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MouseMove [BetaBrowserMouseMoveConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`mouse_move`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Navigate [BetaBrowserNavigateConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`navigate`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



NewTab [BetaBrowserNewTabConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`new_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ReadConsole [BetaBrowserReadConsoleConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`read_console`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ReadNetwork [BetaBrowserReadNetworkConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`read_network`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ReadPage [BetaBrowserReadPageConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`read_page`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



RightClick [BetaBrowserRightClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`right_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Screenshot [BetaBrowserScreenshotConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`screenshot`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Scroll [BetaBrowserScrollConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`scroll`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



ScrollTo [BetaBrowserScrollToConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`scroll_to`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



SwitchTab [BetaBrowserSwitchTabConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`switch_tab`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



TripleClick [BetaBrowserTripleClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`triple_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Wait [BetaBrowserWaitConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`wait`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Zoom [BetaBrowserZoomConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`zoom`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserTripleClickConfig struct { DeferLoading; Enabled }

`triple_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserTripleClickInput struct { Target; Modifiers; TabID }

Triple left-click at a viewport coordinate or on an element by reference
(typically selects a line or paragraph).



Target [BetaBrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BetaBrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BetaBrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserTripleClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserTripleClickInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Triple left-click at a viewport coordinate or on an element by reference
(typically selects a line or paragraph).



Target [BetaBrowserClickTargetUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Where to act: either a viewport coordinate or an element reference.

One of the following:



type BetaBrowserCoordinateTarget struct { Type: "coordinate"; X; Y }

A point in the browser viewport, in viewport pixels (the same frame as a
full-viewport screenshot).

Type Coordinate



X int64

Pixels from the left edge of the viewport.

minimum0



Y int64

Pixels from the top edge of the viewport.

minimum0



type BetaBrowserRefTarget struct { Type: "ref"; Ref }

An element on the page, identified by a reference from a prior `read_page` or
`find` result. References are scoped to the tab that produced them and become
stale after navigation or a major re-render.

Type Ref

Ref string

An element reference (e.g. "ref\_7") returned by a prior `read_page` or `find` result.

Modifiers string Optional

Optional modifier key chord to hold for the duration of this action (e.g. "shift", "ctrl+shift", "cmd+alt").

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name TripleClick

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserTypeConfig struct { DeferLoading; Enabled }

`type`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserTypeInput struct { Text; TabID }

Type a literal string at the current focus.

Text string

The text to type.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserTypeToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserTypeInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type a literal string at the current focus.

Text string

The text to type.

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name Type

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserWaitConfig struct { DeferLoading; Enabled }

`wait`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserWaitInput struct { Duration; TabID }

Pause for the given duration.



Duration float64

Seconds to wait (maximum 30).

minimum0

maximum30

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserWaitToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserWaitInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Pause for the given duration.



Duration float64

Seconds to wait (maximum 30).

minimum0

maximum30

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name Wait

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBrowserZoomConfig struct { DeferLoading; Enabled }

`zoom`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaBrowserZoomInput struct { Region; TabID }

Return a cropped screenshot of the given viewport region, scaled up for closer
inspection — useful for small icons, buttons, or text. Coordinates are in the
same viewport-pixel space as a full screenshot.



Region []int64

[x0, y0, x1, y1] in viewport pixels.

minItems4

maxItems4

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.



type BetaBrowserZoomToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaBrowserZoomInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Return a cropped screenshot of the given viewport region, scaled up for closer
inspection — useful for small icons, buttons, or text. Coordinates are in the
same viewport-pixel space as a full screenshot.



Region []int64

[x0, y0, x1, y1] in viewport pixels.

minItems4

maxItems4

TabID string Optional

Tab to act on. Defaults to the active tab when omitted.

Name Zoom

ToolsetName Browser



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaCacheControlEphemeral struct { Type: "ephemeral"; TTL }

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaCacheCreation struct { Ephemeral1hInputTokens; Ephemeral5mInputTokens }



Ephemeral1hInputTokens int64

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



Ephemeral5mInputTokens int64

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0



type BetaCacheMissMessagesChanged struct { Type: "messages\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type MessagesChanged

defaultmessages\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type BetaCacheMissModelChanged struct { Type: "model\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type ModelChanged

defaultmodel\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type BetaCacheMissPreviousMessageNotFound struct { Type: "previous\_message\_not\_found" }

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type PreviousMessageNotFound

defaultprevious\_message\_not\_found



type BetaCacheMissReasonUnion interface{…}

One of the following:



type BetaCacheMissModelChanged struct { Type: "model\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type ModelChanged

defaultmodel\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type BetaCacheMissSystemChanged struct { Type: "system\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type SystemChanged

defaultsystem\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type BetaCacheMissToolsChanged struct { Type: "tools\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type ToolsChanged

defaulttools\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type BetaCacheMissMessagesChanged struct { Type: "messages\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type MessagesChanged

defaultmessages\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type BetaCacheMissPreviousMessageNotFound struct { Type: "previous\_message\_not\_found" }

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type PreviousMessageNotFound

defaultprevious\_message\_not\_found



type BetaCacheMissUnavailable struct { Type: "unavailable" }

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type Unavailable

defaultunavailable



type BetaCacheMissSystemChanged struct { Type: "system\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type SystemChanged

defaultsystem\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type BetaCacheMissToolsChanged struct { Type: "tools\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type ToolsChanged

defaulttools\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type BetaCacheMissUnavailable struct { Type: "unavailable" }

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type Unavailable

defaultunavailable



type BetaCitationCharLocation struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type CharLocation

defaultchar\_location

CitedText string



DocumentIndex int64

minimum0

DocumentTitle string

EndCharIndex int64

FileID string



StartCharIndex int64

minimum0



type BetaCitationCharLocationParam struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type CharLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndCharIndex int64



StartCharIndex int64

minimum0



type BetaCitationConfig struct { Enabled }



Enabled bool

defaultfalse



type BetaCitationContentBlockLocation struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type ContentBlockLocation

defaultcontent\_block\_location



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0

DocumentTitle string



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

FileID string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type BetaCitationContentBlockLocationParam struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type ContentBlockLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type BetaCitationPageLocation struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type PageLocation

defaultpage\_location

CitedText string



DocumentIndex int64

minimum0

DocumentTitle string

EndPageNumber int64

FileID string



StartPageNumber int64

minimum1



type BetaCitationPageLocationParam struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type PageLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndPageNumber int64



StartPageNumber int64

minimum1



type BetaCitationSearchResultLocation struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }



Type SearchResultLocation

defaultsearch\_result\_location



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



SearchResultIndex int64

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

Source string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0

Title string



type BetaCitationSearchResultLocationParam struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }

Type SearchResultLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



SearchResultIndex int64

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

Source string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0

Title string



type BetaCitationWebSearchResultLocationParam struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }

Type WebSearchResultLocation

CitedText string

EncryptedIndex string



Title string

minLength1

maxLength512



URL string

minLength1



type BetaCitationsConfigParamResp struct { Enabled }

Enabled bool Optional



type BetaCitationsDelta struct { Type: "citations\_delta"; Citation }



Type CitationsDelta

defaultcitations\_delta



Citation BetaCitationsDeltaCitationUnion

One of the following:



type BetaCitationCharLocation struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type CharLocation

defaultchar\_location

CitedText string



DocumentIndex int64

minimum0

DocumentTitle string

EndCharIndex int64

FileID string



StartCharIndex int64

minimum0



type BetaCitationPageLocation struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type PageLocation

defaultpage\_location

CitedText string



DocumentIndex int64

minimum0

DocumentTitle string

EndPageNumber int64

FileID string



StartPageNumber int64

minimum1



type BetaCitationContentBlockLocation struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type ContentBlockLocation

defaultcontent\_block\_location



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0

DocumentTitle string



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

FileID string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type BetaCitationsWebSearchResultLocation struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }



Type WebSearchResultLocation

defaultweb\_search\_result\_location

CitedText string

EncryptedIndex string



Title string

maxLength512

URL string



type BetaCitationSearchResultLocation struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }



Type SearchResultLocation

defaultsearch\_result\_location



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



SearchResultIndex int64

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

Source string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0

Title string



type BetaCitationsWebSearchResultLocation struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }



Type WebSearchResultLocation

defaultweb\_search\_result\_location

CitedText string

EncryptedIndex string



Title string

maxLength512

URL string



type BetaClearThinking20251015EditParam struct { Type: "clear\_thinking\_20251015"; Keep }

Type ClearThinking20251015



Keep BetaClearThinking20251015EditKeepUnionParam Optional

Number of most recent assistant turns to keep thinking blocks for. Older turns will have their thinking blocks removed.

One of the following:



type BetaThinkingTurnsParam struct { Type: "thinking\_turns"; Value }

Type ThinkingTurns



Value int64

minimum1



type BetaAllThinkingTurnsParam struct { Type: "all" }

Type All

All



type BetaClearThinking20251015EditResponse struct { Type: "clear\_thinking\_20251015"; ClearedInputTokens; ClearedThinkingTurns }



Type ClearThinking20251015

The type of context management edit applied.

defaultclear\_thinking\_20251015



ClearedInputTokens int64

Number of input tokens cleared by this edit.

minimum0



ClearedThinkingTurns int64

Number of thinking turns that were cleared.

minimum0



type BetaClearToolUses20250919EditParam struct { Type: "clear\_tool\_uses\_20250919"; ClearAtLeast; ClearToolInputs; /\* 3 more \*/ }

Type ClearToolUses20250919



ClearAtLeast [BetaInputTokensClearAtLeastParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Minimum number of tokens that must be cleared when triggered. Context will only be modified if at least this many tokens can be removed.

Type InputTokens



Value int64

minimum0



ClearToolInputs BetaClearToolUses20250919EditClearToolInputsUnionParam Optional

Whether to clear all tool inputs (bool) or specific tool inputs to clear (list)

One of the following:

bool

[]string

ExcludeTools []string Optional

Tool names whose uses are preserved from clearing



Keep [BetaToolUsesKeepParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Number of tool uses to retain in the conversation

Type ToolUses



Value int64

minimum0



Trigger BetaClearToolUses20250919EditTriggerUnionParam Optional

Condition that triggers the context management strategy

One of the following:



type BetaInputTokensTriggerParam struct { Type: "input\_tokens"; Value }

Type InputTokens



Value int64

minimum1



type BetaToolUsesTriggerParam struct { Type: "tool\_uses"; Value }

Type ToolUses



Value int64

minimum1



type BetaClearToolUses20250919EditResponse struct { Type: "clear\_tool\_uses\_20250919"; ClearedInputTokens; ClearedToolUses }



Type ClearToolUses20250919

The type of context management edit applied.

defaultclear\_tool\_uses\_20250919



ClearedInputTokens int64

Number of input tokens cleared by this edit.

minimum0



ClearedToolUses int64

Number of tool uses that were cleared.

minimum0



type BetaCodeExecutionOutputBlock struct { Type: "code\_execution\_output"; FileID }



Type CodeExecutionOutput

defaultcode\_execution\_output

FileID string



type BetaCodeExecutionOutputBlockParam struct { Type: "code\_execution\_output"; FileID }

Type CodeExecutionOutput

FileID string



type BetaCodeExecutionResultBlock struct { Type: "code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }



Type CodeExecutionResult

defaultcode\_execution\_result



Content [][BetaCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



Type CodeExecutionOutput

defaultcode\_execution\_output

FileID string

ReturnCode int64

Stderr string

Stdout string



type BetaCodeExecutionResultBlockParam struct { Type: "code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }

Type CodeExecutionResult



Content [][BetaCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type CodeExecutionOutput

FileID string

ReturnCode int64

Stderr string

Stdout string



type BetaCodeExecutionTool20250522 struct { Type: "code\_execution\_20250522"; Name; AllowedCallers; /\* 3 more \*/ }

Type CodeExecution20250522



Name CodeExecution

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaCodeExecutionTool20250825 struct { Type: "code\_execution\_20250825"; Name; AllowedCallers; /\* 3 more \*/ }

Type CodeExecution20250825



Name CodeExecution

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaCodeExecutionTool20260120 struct { Type: "code\_execution\_20260120"; Name; AllowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).

Type CodeExecution20260120



Name CodeExecution

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaCodeExecutionTool20260521 struct { Type: "code\_execution\_20260521"; Name; AllowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence.

Type CodeExecution20260521



Name CodeExecution

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaCodeExecutionToolResultBlock struct { Type: "code\_execution\_tool\_result"; Content; ToolUseID }



Type CodeExecutionToolResult

defaultcode\_execution\_tool\_result



Content [BetaCodeExecutionToolResultBlockContentUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



type BetaCodeExecutionToolResultError struct { Type: "code\_execution\_tool\_result\_error"; ErrorCode }



Type CodeExecutionToolResultError

defaultcode\_execution\_tool\_result\_error



ErrorCode [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:

const BetaCodeExecutionToolResultErrorCodeInvalidToolInput [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "invalid\_tool\_input"

const BetaCodeExecutionToolResultErrorCodeUnavailable [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "unavailable"

const BetaCodeExecutionToolResultErrorCodeTooManyRequests [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "too\_many\_requests"

const BetaCodeExecutionToolResultErrorCodeExecutionTimeExceeded [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "execution\_time\_exceeded"



type BetaCodeExecutionResultBlock struct { Type: "code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }



Type CodeExecutionResult

defaultcode\_execution\_result



Content [][BetaCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



Type CodeExecutionOutput

defaultcode\_execution\_output

FileID string

ReturnCode int64

Stderr string

Stdout string



type BetaEncryptedCodeExecutionResultBlock struct { Type: "encrypted\_code\_execution\_result"; Content; EncryptedStdout; /\* 2 more \*/ }

Code execution result with encrypted stdout for PFC + web\_search results.



Type EncryptedCodeExecutionResult

defaultencrypted\_code\_execution\_result



Content [][BetaCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



Type CodeExecutionOutput

defaultcode\_execution\_output

FileID string

EncryptedStdout string

ReturnCode int64

Stderr string



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaCodeExecutionToolResultBlockContentUnion interface{…}

One of the following:



type BetaCodeExecutionToolResultError struct { Type: "code\_execution\_tool\_result\_error"; ErrorCode }



Type CodeExecutionToolResultError

defaultcode\_execution\_tool\_result\_error



ErrorCode [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:

const BetaCodeExecutionToolResultErrorCodeInvalidToolInput [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "invalid\_tool\_input"

const BetaCodeExecutionToolResultErrorCodeUnavailable [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "unavailable"

const BetaCodeExecutionToolResultErrorCodeTooManyRequests [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "too\_many\_requests"

const BetaCodeExecutionToolResultErrorCodeExecutionTimeExceeded [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "execution\_time\_exceeded"



type BetaCodeExecutionResultBlock struct { Type: "code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }



Type CodeExecutionResult

defaultcode\_execution\_result



Content [][BetaCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



Type CodeExecutionOutput

defaultcode\_execution\_output

FileID string

ReturnCode int64

Stderr string

Stdout string



type BetaEncryptedCodeExecutionResultBlock struct { Type: "encrypted\_code\_execution\_result"; Content; EncryptedStdout; /\* 2 more \*/ }

Code execution result with encrypted stdout for PFC + web\_search results.



Type EncryptedCodeExecutionResult

defaultencrypted\_code\_execution\_result



Content [][BetaCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



Type CodeExecutionOutput

defaultcode\_execution\_output

FileID string

EncryptedStdout string

ReturnCode int64

Stderr string



type BetaCodeExecutionToolResultBlockParam struct { Type: "code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }

Type CodeExecutionToolResult



Content [BetaCodeExecutionToolResultBlockParamContentUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



type BetaCodeExecutionToolResultErrorParam struct { Type: "code\_execution\_tool\_result\_error"; ErrorCode }

Type CodeExecutionToolResultError



ErrorCode [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:

const BetaCodeExecutionToolResultErrorCodeInvalidToolInput [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "invalid\_tool\_input"

const BetaCodeExecutionToolResultErrorCodeUnavailable [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "unavailable"

const BetaCodeExecutionToolResultErrorCodeTooManyRequests [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "too\_many\_requests"

const BetaCodeExecutionToolResultErrorCodeExecutionTimeExceeded [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "execution\_time\_exceeded"



type BetaCodeExecutionResultBlockParam struct { Type: "code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }

Type CodeExecutionResult



Content [][BetaCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type CodeExecutionOutput

FileID string

ReturnCode int64

Stderr string

Stdout string



type BetaEncryptedCodeExecutionResultBlockParam struct { Type: "encrypted\_code\_execution\_result"; Content; EncryptedStdout; /\* 2 more \*/ }

Code execution result with encrypted stdout for PFC + web\_search results.

Type EncryptedCodeExecutionResult



Content [][BetaCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type CodeExecutionOutput

FileID string

EncryptedStdout string

ReturnCode int64

Stderr string



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaCodeExecutionToolResultBlockParamContentUnion interface{…}

One of the following:



type BetaCodeExecutionToolResultErrorParam struct { Type: "code\_execution\_tool\_result\_error"; ErrorCode }

Type CodeExecutionToolResultError



ErrorCode [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:

const BetaCodeExecutionToolResultErrorCodeInvalidToolInput [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "invalid\_tool\_input"

const BetaCodeExecutionToolResultErrorCodeUnavailable [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "unavailable"

const BetaCodeExecutionToolResultErrorCodeTooManyRequests [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "too\_many\_requests"

const BetaCodeExecutionToolResultErrorCodeExecutionTimeExceeded [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "execution\_time\_exceeded"



type BetaCodeExecutionResultBlockParam struct { Type: "code\_execution\_result"; Content; ReturnCode; /\* 2 more \*/ }

Type CodeExecutionResult



Content [][BetaCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type CodeExecutionOutput

FileID string

ReturnCode int64

Stderr string

Stdout string



type BetaEncryptedCodeExecutionResultBlockParam struct { Type: "encrypted\_code\_execution\_result"; Content; EncryptedStdout; /\* 2 more \*/ }

Code execution result with encrypted stdout for PFC + web\_search results.

Type EncryptedCodeExecutionResult



Content [][BetaCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type CodeExecutionOutput

FileID string

EncryptedStdout string

ReturnCode int64

Stderr string



type BetaCodeExecutionToolResultError struct { Type: "code\_execution\_tool\_result\_error"; ErrorCode }



Type CodeExecutionToolResultError

defaultcode\_execution\_tool\_result\_error



ErrorCode [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:

const BetaCodeExecutionToolResultErrorCodeInvalidToolInput [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "invalid\_tool\_input"

const BetaCodeExecutionToolResultErrorCodeUnavailable [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "unavailable"

const BetaCodeExecutionToolResultErrorCodeTooManyRequests [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "too\_many\_requests"

const BetaCodeExecutionToolResultErrorCodeExecutionTimeExceeded [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "execution\_time\_exceeded"



type BetaCodeExecutionToolResultErrorCode string

One of the following:

const BetaCodeExecutionToolResultErrorCodeInvalidToolInput [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "invalid\_tool\_input"

const BetaCodeExecutionToolResultErrorCodeUnavailable [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "unavailable"

const BetaCodeExecutionToolResultErrorCodeTooManyRequests [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "too\_many\_requests"

const BetaCodeExecutionToolResultErrorCodeExecutionTimeExceeded [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "execution\_time\_exceeded"



type BetaCodeExecutionToolResultErrorParam struct { Type: "code\_execution\_tool\_result\_error"; ErrorCode }

Type CodeExecutionToolResultError



ErrorCode [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:

const BetaCodeExecutionToolResultErrorCodeInvalidToolInput [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "invalid\_tool\_input"

const BetaCodeExecutionToolResultErrorCodeUnavailable [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "unavailable"

const BetaCodeExecutionToolResultErrorCodeTooManyRequests [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "too\_many\_requests"

const BetaCodeExecutionToolResultErrorCodeExecutionTimeExceeded [BetaCodeExecutionToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "execution\_time\_exceeded"



type BetaCompact20260112EditParam struct { Type: "compact\_20260112"; Instructions; PauseAfterCompaction; Trigger }

Automatically compact older context when reaching the configured trigger threshold.

Type Compact20260112

Instructions string Optional

Additional instructions for summarization.

PauseAfterCompaction bool Optional

Whether to pause after compaction and return the compaction block to the user.



Trigger [BetaInputTokensTriggerParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

When to trigger compaction. Defaults to 150000 input tokens.

Type InputTokens



Value int64

minimum1



type BetaCompactionBlock struct { Type: "compaction"; Content; EncryptedContent; /\* 2 more \*/ }

A compaction block returned when autocompact is triggered.

When content is None, it indicates the compaction failed to produce a valid
summary (e.g., malformed output from the model). Clients may round-trip
compaction blocks with null content; the server treats them as no-ops.



Type Compaction

defaultcompaction

Content string

Summary of compacted content, or null if compaction failed

EncryptedContent string⁠

Opaque metadata from prior compaction, to be round-tripped verbatim

Signature string Optional

Signature over the summary, to be sent back with the block verbatim



ToolChanges []BetaCompactionBlockToolChangeUnion Optional

The tool changes of the compacted range: the `tool_addition` and `tool_removal` blocks that take the request's `tools` to the tool set in effect at the end of the range, or `[]` when the range changed no tool. Absent when the server did not compute them. Send the block back unchanged.

One of the following:



type BetaResponseToolAdditionBlock struct { Type: "tool\_addition"; Tool }

An entry of a `compaction` block's `tool_changes`: a tool the
compacted range made available, as a reference to a `tools` entry or
MCP toolset, or as the tool definition in effect at the end of the
range, by value. Send it back unchanged.



Type ToolAddition

defaulttool\_addition



Tool BetaResponseToolAdditionBlockToolUnion

The tool made available: a reference to a `tools` entry or MCP toolset, or a `tool_definition` carrying the definition by value.

One of the following:



type BetaResponseToolChangeToolReference struct { Type: "tool\_reference"; Name }

Reference to a single tool, by the name the model uses to call it, as
a `compaction` block's `tool_changes` entry reports it: a tool
declared in `tools` or defined by an earlier `tool_addition` block.
Send it back unchanged with the block.



Type ToolReference

defaulttool\_reference

Name string



type BetaResponseToolChangeMCPToolReference struct { Type: "mcp\_tool\_reference"; Name; ServerName }

Reference to a single MCP tool, by its server and its name on that
server, as a `compaction` block's `tool_changes` entry reports it.
Send it back unchanged with the block.



Type MCPToolReference

defaultmcp\_tool\_reference

Name string

ServerName string



type BetaResponseToolChangeMCPToolsetReference struct { Type: "mcp\_toolset\_reference"; ServerName }

Reference to every tool in the named MCP server's toolset, as a
`compaction` block's `tool_changes` entry reports it. Send it back
unchanged with the block.



Type MCPToolsetReference

defaultmcp\_toolset\_reference

ServerName string



type BetaToolChangeToolDefinition struct { Type: "tool\_definition"; Definition }

A tool defined by value, as a `compaction` block's `tool_changes` entry
reports it: `definition` is the tool's definition as it was sent, in the
form of a `tools` entry, without `cache_control`. Send it back unchanged
with the block.



Type ToolDefinition

defaulttool\_definition



Definition [BetaResponseToolUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



type BetaResponseToolRemovalBlock struct { Type: "tool\_removal"; Tool }

An entry of a `compaction` block's `tool_changes`: a tool of the
request's `tools` (or an MCP tool or toolset) that the compacted range
withdrew. Send it back unchanged.



Type ToolRemoval

defaulttool\_removal



Tool BetaResponseToolRemovalBlockToolUnion

A reference to the withdrawn `tools` entry, MCP tool or MCP toolset.

One of the following:



type BetaResponseToolChangeToolReference struct { Type: "tool\_reference"; Name }

Reference to a single tool, by the name the model uses to call it, as
a `compaction` block's `tool_changes` entry reports it: a tool
declared in `tools` or defined by an earlier `tool_addition` block.
Send it back unchanged with the block.



Type ToolReference

defaulttool\_reference

Name string



type BetaResponseToolChangeMCPToolReference struct { Type: "mcp\_tool\_reference"; Name; ServerName }

Reference to a single MCP tool, by its server and its name on that
server, as a `compaction` block's `tool_changes` entry reports it.
Send it back unchanged with the block.



Type MCPToolReference

defaultmcp\_tool\_reference

Name string

ServerName string



type BetaResponseToolChangeMCPToolsetReference struct { Type: "mcp\_toolset\_reference"; ServerName }

Reference to every tool in the named MCP server's toolset, as a
`compaction` block's `tool_changes` entry reports it. Send it back
unchanged with the block.



Type MCPToolsetReference

defaultmcp\_toolset\_reference

ServerName string



type BetaCompactionBlockParam struct { Type: "compaction"; CacheControl; Content; /\* 3 more \*/ }

A compaction block containing summary of previous context.

Users should round-trip these blocks from responses to subsequent requests
to maintain context across compaction boundaries.

When content is None, the block represents a failed compaction. The server
treats these as no-ops. Empty string content is not allowed.

Type Compaction



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

Content string Optional

Summary of previously compacted content, or null if compaction failed

EncryptedContent string Optional

Opaque metadata from prior compaction, to be round-tripped verbatim

Signature string Optional

The block's signature as returned, to be sent back verbatim



ToolChanges []BetaCompactionBlockParamToolChangeUnion Optional

The tool changes of the compacted range, as the server returned them on this block: the `tool_addition` and `tool_removal` entries that take the request's `tools` to the tool set in effect at the end of the range. Send them back unchanged with the block.

One of the following:



type BetaRequestToolAdditionBlockParam struct { Type: "tool\_addition"; Tool; CacheControl }

Mid-conversation directive to make a tool available.

`tool` is a reference to a tool (or MCP toolset) declared in the
request's `tools`. Under the `inline-tools-2026-09-15` beta it may
instead be a reference to a tool defined earlier in `messages`, or a
`tool_definition` object that carries an inline tool definition in
`definition` (the same object a `tools` entry holds). An `mcp_toolset`
definition also requires the `mcp-client-2026-09-15` beta. The tool is
offered to the model from this point in the conversation onward.



type BetaRequestToolRemovalBlockParam struct { Type: "tool\_removal"; Tool; CacheControl }

Mid-conversation directive to withdraw a tool.

`tool` references a tool (or MCP toolset) by name: one declared in the
request's `tools` or defined earlier in `messages`. It is no longer
offered to the model from this point in the conversation onward.



type BetaCompactionConfigParam struct { Type: "summarize"; Instructions }

Compact the whole conversation and return a signed `compaction` block,
alone, that a later request sends back first in `messages`, in place of
the messages it summarizes. There is no trigger and no pause flag: sending
the parameter compacts, and nothing is sampled after the block.

The summarization prompt is the server's own unless `instructions` are
given, which then replace it for this request; a value that is empty or
only whitespace counts as absent.

Type Summarize



Instructions string Optional

Replaces the server's default summarization prompt for this request. An empty or whitespace-only value counts as absent.

maxLength16384



type BetaCompactionContentBlockDelta struct { Type: "compaction\_delta"; Content; EncryptedContent }



Type CompactionDelta

defaultcompaction\_delta

Content string

EncryptedContent string⁠

Opaque metadata from prior compaction, to be round-tripped verbatim



type BetaCompactionIterationUsage struct { Type: "compaction"; CacheCreation; CacheCreationInputTokens; /\* 3 more \*/ }

Token usage for a compaction iteration.



Type Compaction

Usage for a compaction iteration

defaultcompaction



CacheCreation [BetaCacheCreation](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Breakdown of cached tokens by TTL



Ephemeral1hInputTokens int64

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



Ephemeral5mInputTokens int64

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0



CacheCreationInputTokens int64

The number of input tokens used to create the cache entry.

default0

minimum0



CacheReadInputTokens int64

The number of input tokens read from the cache.

default0

minimum0



InputTokens int64

The number of input tokens which were used.

minimum0



OutputTokens int64

The number of output tokens which were used.

minimum0



type BetaComputerCursorPositionConfig struct { DeferLoading; Enabled }

`cursor_position`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

type BetaComputerCursorPositionInput struct{…}

Get the current (x, y) pixel coordinate of the cursor.



type BetaComputerCursorPositionToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$

Input [BetaComputerCursorPositionInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Get the current (x, y) pixel coordinate of the cursor.

Name CursorPosition

ToolsetName Computer



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaComputerDoubleClickConfig struct { DeferLoading; Enabled }

`double_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaComputerDoubleClickInput struct { Coordinate; Text }

Double-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



type BetaComputerDoubleClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaComputerDoubleClickInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Double-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

Name DoubleClick

ToolsetName Computer



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaComputerHoldKeyConfig struct { DeferLoading; Enabled }

`hold_key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaComputerHoldKeyInput struct { Duration; Text }

Hold down a key or key-combination for a specified duration. Uses the same key
syntax as `key`.



Duration int64

Duration to hold the key, in seconds.

maximum300

Text string

The key or key-combination to hold.



type BetaComputerHoldKeyToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaComputerHoldKeyInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Hold down a key or key-combination for a specified duration. Uses the same key
syntax as `key`.



Duration int64

Duration to hold the key, in seconds.

maximum300

Text string

The key or key-combination to hold.

Name HoldKey

ToolsetName Computer



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaComputerKeyConfig struct { DeferLoading; Enabled }

`key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaComputerKeyInput struct { Text; Repeat }

Press a key or key-combination on the keyboard. Use "+" to combine modifiers with
a key (e.g. "ctrl+s", "alt+Tab", "ctrl+shift+Escape"). Key names are
case-insensitive; common names like "Return", "Tab", "Escape", "Up", "Down",
"Left", "Right", "Home", "End", "Page\_Up", "Page\_Down", "Delete", "BackSpace" are
supported.

Text string

The key or key-combination to press.



Repeat int64 Optional

Number of times to repeat the key press. Default is 1.

minimum1

maximum100



type BetaComputerKeyToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaComputerKeyInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Press a key or key-combination on the keyboard. Use "+" to combine modifiers with
a key (e.g. "ctrl+s", "alt+Tab", "ctrl+shift+Escape"). Key names are
case-insensitive; common names like "Return", "Tab", "Escape", "Up", "Down",
"Left", "Right", "Home", "End", "Page\_Up", "Page\_Down", "Delete", "BackSpace" are
supported.

Text string

The key or key-combination to press.



Repeat int64 Optional

Number of times to repeat the key press. Default is 1.

minimum1

maximum100

Name Key

ToolsetName Computer



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaComputerLeftClickConfig struct { DeferLoading; Enabled }

`left_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaComputerLeftClickDragConfig struct { DeferLoading; Enabled }

`left_click_drag`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaComputerLeftClickDragInput struct { Coordinate; StartCoordinate; Text }

Click and drag the cursor from `start_coordinate` to `coordinate`.



Coordinate []int64

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2



StartCoordinate []int64

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



type BetaComputerLeftClickDragToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaComputerLeftClickDragInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Click and drag the cursor from `start_coordinate` to `coordinate`.



Coordinate []int64

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2



StartCoordinate []int64

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

Name LeftClickDrag

ToolsetName Computer



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaComputerLeftClickInput struct { Coordinate; Text }

Click the left mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



type BetaComputerLeftClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaComputerLeftClickInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Click the left mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

Name LeftClick

ToolsetName Computer



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaComputerLeftMouseDownConfig struct { DeferLoading; Enabled }

`left_mouse_down`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

type BetaComputerLeftMouseDownInput struct{…}

Press and hold the left mouse button at the current cursor position.



type BetaComputerLeftMouseDownToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$

Input [BetaComputerLeftMouseDownInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Press and hold the left mouse button at the current cursor position.

Name LeftMouseDown

ToolsetName Computer



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaComputerLeftMouseUpConfig struct { DeferLoading; Enabled }

`left_mouse_up`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

type BetaComputerLeftMouseUpInput struct{…}

Release the left mouse button.



type BetaComputerLeftMouseUpToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$

Input [BetaComputerLeftMouseUpInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Release the left mouse button.

Name LeftMouseUp

ToolsetName Computer



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaComputerMiddleClickConfig struct { DeferLoading; Enabled }

`middle_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaComputerMiddleClickInput struct { Coordinate; Text }

Click the middle mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



type BetaComputerMiddleClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaComputerMiddleClickInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Click the middle mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

Name MiddleClick

ToolsetName Computer



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaComputerMouseMoveConfig struct { DeferLoading; Enabled }

`mouse_move`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaComputerMouseMoveInput struct { Coordinate }

Move the cursor to a specified (x, y) pixel coordinate. Use this ONLY to hover
without clicking; otherwise use a click action directly.



Coordinate []int64

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2



type BetaComputerMouseMoveToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaComputerMouseMoveInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Move the cursor to a specified (x, y) pixel coordinate. Use this ONLY to hover
without clicking; otherwise use a click action directly.



Coordinate []int64

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Name MouseMove

ToolsetName Computer



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaComputerRightClickConfig struct { DeferLoading; Enabled }

`right_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaComputerRightClickInput struct { Coordinate; Text }

Click the right mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



type BetaComputerRightClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaComputerRightClickInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Click the right mouse button at the specified (x, y) pixel coordinate, or the
current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

Name RightClick

ToolsetName Computer



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaComputerScreenshotConfig struct { DeferLoading; Enabled }

`screenshot`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.

type BetaComputerScreenshotInput struct{…}

Take a screenshot of the screen.



type BetaComputerScreenshotToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$

Input [BetaComputerScreenshotInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Take a screenshot of the screen.

Name Screenshot

ToolsetName Computer



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaComputerScrollConfig struct { DeferLoading; Enabled }

`scroll`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaComputerScrollDirection string

One of the following:

const BetaComputerScrollDirectionUp [BetaComputerScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "up"

const BetaComputerScrollDirectionDown [BetaComputerScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "down"

const BetaComputerScrollDirectionLeft [BetaComputerScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "left"

const BetaComputerScrollDirectionRight [BetaComputerScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "right"



type BetaComputerScrollInput struct { ScrollAmount; ScrollDirection; Coordinate; Text }

Scroll the screen at the specified (x, y) pixel coordinate, or the current cursor
position if `coordinate` is omitted. Do NOT use PageUp/PageDown to scroll.

ScrollAmount int64

Number of 'clicks' of the scroll wheel.



ScrollDirection [BetaComputerScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:

const BetaComputerScrollDirectionUp [BetaComputerScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "up"

const BetaComputerScrollDirectionDown [BetaComputerScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "down"

const BetaComputerScrollDirectionLeft [BetaComputerScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "left"

const BetaComputerScrollDirectionRight [BetaComputerScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "right"



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



type BetaComputerScrollToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaComputerScrollInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Scroll the screen at the specified (x, y) pixel coordinate, or the current cursor
position if `coordinate` is omitted. Do NOT use PageUp/PageDown to scroll.

ScrollAmount int64

Number of 'clicks' of the scroll wheel.



ScrollDirection [BetaComputerScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:

const BetaComputerScrollDirectionUp [BetaComputerScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "up"

const BetaComputerScrollDirectionDown [BetaComputerScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "down"

const BetaComputerScrollDirectionLeft [BetaComputerScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "left"

const BetaComputerScrollDirectionRight [BetaComputerScrollDirection](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "right"



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

Name Scroll

ToolsetName Computer



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaComputerToolUseBlockUnion interface{…}

One of the following:



type BetaComputerKeyToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerHoldKeyToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerTypeToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerCursorPositionToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerMouseMoveToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerLeftMouseDownToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerLeftMouseUpToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerLeftClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerLeftClickDragToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerRightClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerMiddleClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerDoubleClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerTripleClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerScrollToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerWaitToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerScreenshotToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerZoomToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerToolset20260801 struct { Type: "computer\_toolset\_20260801"; CacheControl; Configs }

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.

Type ComputerToolset20260801



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Configs [BetaComputerToolsetConfigs](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



Type [BetaComputerTypeConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`type`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



CursorPosition [BetaComputerCursorPositionConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`cursor_position`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



DoubleClick [BetaComputerDoubleClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`double_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



HoldKey [BetaComputerHoldKeyConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`hold_key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Key [BetaComputerKeyConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClick [BetaComputerLeftClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClickDrag [BetaComputerLeftClickDragConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_click_drag`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseDown [BetaComputerLeftMouseDownConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_mouse_down`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseUp [BetaComputerLeftMouseUpConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_mouse_up`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MiddleClick [BetaComputerMiddleClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`middle_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MouseMove [BetaComputerMouseMoveConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`mouse_move`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



RightClick [BetaComputerRightClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`right_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Screenshot [BetaComputerScreenshotConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`screenshot`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Scroll [BetaComputerScrollConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`scroll`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



TripleClick [BetaComputerTripleClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`triple_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Wait [BetaComputerWaitConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`wait`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Zoom [BetaComputerZoomConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`zoom`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaComputerToolsetConfigs struct { Type; CursorPosition; DoubleClick; /\* 14 more \*/ }

Per-member configuration for `computer_toolset_20260801`: one
optional field per member tool, keyed by the member name — the same
name the member's `tool_use` blocks carry. Every member is an
accepted key, and a member's defaults apply wherever its key is
absent. Unknown keys are rejected: the field set is this toolset
version's complete member set.



Type [BetaComputerTypeConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`type`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



CursorPosition [BetaComputerCursorPositionConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`cursor_position`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



DoubleClick [BetaComputerDoubleClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`double_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



HoldKey [BetaComputerHoldKeyConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`hold_key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Key [BetaComputerKeyConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`key`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClick [BetaComputerLeftClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftClickDrag [BetaComputerLeftClickDragConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_click_drag`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseDown [BetaComputerLeftMouseDownConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_mouse_down`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



LeftMouseUp [BetaComputerLeftMouseUpConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`left_mouse_up`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MiddleClick [BetaComputerMiddleClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`middle_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



MouseMove [BetaComputerMouseMoveConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`mouse_move`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



RightClick [BetaComputerRightClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`right_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Screenshot [BetaComputerScreenshotConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`screenshot`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Scroll [BetaComputerScrollConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`scroll`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



TripleClick [BetaComputerTripleClickConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`triple_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Wait [BetaComputerWaitConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`wait`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



Zoom [BetaComputerZoomConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

`zoom`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaComputerTripleClickConfig struct { DeferLoading; Enabled }

`triple_click`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaComputerTripleClickInput struct { Coordinate; Text }

Triple-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").



type BetaComputerTripleClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaComputerTripleClickInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Triple-click the left mouse button at the specified (x, y) pixel coordinate, or
the current cursor position if `coordinate` is omitted.



Coordinate []int64 Optional

(x, y): x pixels from the left edge, y pixels from the top edge.

minItems2

maxItems2

Text string Optional

Optional key combination to hold down during this action (e.g. "ctrl", "shift", "ctrl+shift").

Name TripleClick

ToolsetName Computer



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaComputerTypeConfig struct { DeferLoading; Enabled }

`type`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaComputerTypeInput struct { Text }

Type a string of text on the keyboard.

Text string

The text to type.



type BetaComputerTypeToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaComputerTypeInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type a string of text on the keyboard.

Text string

The text to type.

Name Type

ToolsetName Computer



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaComputerWaitConfig struct { DeferLoading; Enabled }

`wait`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaComputerWaitInput struct { Duration }

Wait for a specified duration.



Duration int64

Duration to wait, in seconds.

maximum300



type BetaComputerWaitToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaComputerWaitInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Wait for a specified duration.



Duration int64

Duration to wait, in seconds.

maximum300

Name Wait

ToolsetName Computer



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaComputerZoomConfig struct { DeferLoading; Enabled }

`zoom`'s config overrides.

DeferLoading bool Optional

Defer loading for this member. Must resolve to the same value on every enabled member of the toolset.

Enabled bool Optional

Whether this member is offered to the model. Default is per member, per the toolset's documentation. A member whose enabled resolves false is withheld from the served schema.



type BetaComputerZoomInput struct { Region }

Take a screenshot of a rectangular region. Region coordinates are in the
full-screenshot space (not physical display pixels). The crop is scaled up to
fill the image budget so fine details become legible.



Region []int64

(x0, y0, x1, y1): The region to capture.

minItems4

maxItems4



type BetaComputerZoomToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$



Input [BetaComputerZoomInput](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Take a screenshot of a rectangular region. Region coordinates are in the
full-screenshot space (not physical display pixels). The crop is scaled up to
fill the image budget so fine details become legible.



Region []int64

(x0, y0, x1, y1): The region to capture.

minItems4

maxItems4

Name Zoom

ToolsetName Computer



Caller [BetaToolUseCallerUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaContainer struct { ID; ExpiresAt; Skills }

Information about the container used in the request (for the code execution tool)

ID string

Identifier for the container used in this request



ExpiresAt Time

The time at which the container will expire.

formatdate-time



Skills [][BetaContainerSkill](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Skills loaded in the container



Type BetaContainerSkillType

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

const BetaContainerSkillTypeAnthropic BetaContainerSkillType = "anthropic"

const BetaContainerSkillTypeCustom BetaContainerSkillType = "custom"



SkillID string

Skill ID

minLength1

maxLength64



Version string

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



type BetaContainerParams struct { ID; Skills }

Container parameters with skills to be loaded.

ID string Optional

Container id



Skills [][BetaSkillParams](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

List of skills to load in the container

maxItems20



Type BetaSkillParamsType

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

const BetaSkillParamsTypeAnthropic BetaSkillParamsType = "anthropic"

const BetaSkillParamsTypeCustom BetaSkillParamsType = "custom"



SkillID string

Skill ID

minLength1

maxLength64



Version string Optional

Skill version or 'latest' for most recent version

minLength1

maxLength64



type BetaContainerSkill struct { Type; SkillID; Version }

A skill that was loaded in a container (response model).



Type BetaContainerSkillType

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

const BetaContainerSkillTypeAnthropic BetaContainerSkillType = "anthropic"

const BetaContainerSkillTypeCustom BetaContainerSkillType = "custom"



SkillID string

Skill ID

minLength1

maxLength64



Version string

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



type BetaContainerUploadBlock struct { Type: "container\_upload"; FileID }

Response model for a file uploaded to the container.



Type ContainerUpload

defaultcontainer\_upload

FileID string



type BetaContainerUploadBlockParam struct { Type: "container\_upload"; FileID; CacheControl }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

Type ContainerUpload

FileID string



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaContentBlockUnion interface{…}

One of the following:



type BetaTextBlock struct { Type: "text"; Citations; Text }



type BetaThinkingBlock struct { Type: "thinking"; Signature; Thinking }



Type Thinking

defaultthinking



Signature string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

Thinking string

The text of Claude's thinking process for this block.



type BetaRedactedThinkingBlock struct { Type: "redacted\_thinking"; Data }



Type RedactedThinking

defaultredacted\_thinking



Data string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



type BetaToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaServerToolUseBlock struct { Type: "server\_tool\_use"; ID; Input; /\* 2 more \*/ }



type BetaWebSearchToolResultBlock struct { Type: "web\_search\_tool\_result"; Content; ToolUseID; Caller }



type BetaWebFetchToolResultBlock struct { Type: "web\_fetch\_tool\_result"; Content; ToolUseID; Caller }



type BetaAdvisorToolResultBlock struct { Type: "advisor\_tool\_result"; Content; ToolUseID }⁠



type BetaCodeExecutionToolResultBlock struct { Type: "code\_execution\_tool\_result"; Content; ToolUseID }



Type CodeExecutionToolResult

defaultcode\_execution\_tool\_result



Content [BetaCodeExecutionToolResultBlockContentUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBashCodeExecutionToolResultBlock struct { Type: "bash\_code\_execution\_tool\_result"; Content; ToolUseID }



type BetaTextEditorCodeExecutionToolResultBlock struct { Type: "text\_editor\_code\_execution\_tool\_result"; Content; ToolUseID }



type BetaToolSearchToolResultBlock struct { Type: "tool\_search\_tool\_result"; Content; ToolUseID }



type BetaMCPToolUseBlock struct { Type: "mcp\_tool\_use"; ID; Input; /\* 2 more \*/ }⁠



Type MCPToolUse

defaultmcp\_tool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$

Input map[string]any

Name string

The name of the MCP tool

ServerName string

The name of the MCP server



type BetaMCPToolResultBlock struct { Type: "mcp\_tool\_result"; Content; IsError; ToolUseID }⁠



type BetaContainerUploadBlock struct { Type: "container\_upload"; FileID }

Response model for a file uploaded to the container.



Type ContainerUpload

defaultcontainer\_upload

FileID string



type BetaCompactionBlock struct { Type: "compaction"; Content; EncryptedContent; /\* 2 more \*/ }⁠

A compaction block returned when autocompact is triggered.

When content is None, it indicates the compaction failed to produce a valid
summary (e.g., malformed output from the model). Clients may round-trip
compaction blocks with null content; the server treats them as no-ops.



Type Compaction

defaultcompaction

Content string

Summary of compacted content, or null if compaction failed

EncryptedContent string⁠

Opaque metadata from prior compaction, to be round-tripped verbatim

Signature string Optional

Signature over the summary, to be sent back with the block verbatim



ToolChanges []BetaCompactionBlockToolChangeUnion Optional

The tool changes of the compacted range: the `tool_addition` and `tool_removal` blocks that take the request's `tools` to the tool set in effect at the end of the range, or `[]` when the range changed no tool. Absent when the server did not compute them. Send the block back unchanged.

One of the following:



type BetaResponseToolAdditionBlock struct { Type: "tool\_addition"; Tool }

An entry of a `compaction` block's `tool_changes`: a tool the
compacted range made available, as a reference to a `tools` entry or
MCP toolset, or as the tool definition in effect at the end of the
range, by value. Send it back unchanged.



type BetaResponseToolRemovalBlock struct { Type: "tool\_removal"; Tool }

An entry of a `compaction` block's `tool_changes`: a tool of the
request's `tools` (or an MCP tool or toolset) that the compacted range
withdrew. Send it back unchanged.



type BetaFallbackBlock struct { Type: "fallback"; From; To; Trigger }⁠

Marks the point in `content` where one model's output gives way to the next.

One block appears per hop where a preceding model actually ran this turn and
declined. A turn where no preceding model ran and declined has no such
boundary and carries no block — the signal for whether a fallback model
served the response is the presence of a `fallback_message` entry in
`usage.iterations`, not this block.

The block is treated like a server-tool content block for streaming: it
arrives via the standard `content_block_start` / `content_block_stop`
pair and carries no deltas.



type BetaMCPToolListingBlock struct { Type: "mcp\_tool\_listing"; MCPServerName; Tools }⁠

The tool listing the server fetched from an MCP server while producing
this response. Send the assistant message back unchanged, this block
included, so later requests use this listing instead of asking the MCP
server again.



Type MCPToolListing

defaultmcp\_tool\_listing

MCPServerName string



Tools [][BetaMCPTool](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

InputSchema map[string]any

Name string

Description string Optional



type BetaContentBlockParamUnion interface{…}

One of the following:



type BetaTextBlockParam struct { Type: "text"; Text; CacheControl; Citations }



type BetaImageBlockParam struct { Type: "image"; Source; CacheControl; Transformations }



type BetaRequestDocumentBlockParam struct { Type: "document"; Source; CacheControl; /\* 3 more \*/ }



type BetaSearchResultBlockParam struct { Type: "search\_result"; Content; Source; /\* 3 more \*/ }



type BetaThinkingBlockParam struct { Type: "thinking"; Signature; Thinking }

Type Thinking



Signature string

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

Thinking string

The `thinking` text of this block as returned by the API.



type BetaRedactedThinkingBlockParam struct { Type: "redacted\_thinking"; Data }

Type RedactedThinking

Data string

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



type BetaToolUseBlockParam struct { Type: "tool\_use"; ID; Input; /\* 4 more \*/ }



type BetaToolResultBlockParam struct { Type: "tool\_result"; ToolUseID; CacheControl; /\* 3 more \*/ }



type BetaServerToolUseBlockParam struct { Type: "server\_tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaWebSearchToolResultBlockParam struct { Type: "web\_search\_tool\_result"; Content; ToolUseID; /\* 2 more \*/ }



type BetaWebFetchToolResultBlockParam struct { Type: "web\_fetch\_tool\_result"; Content; ToolUseID; /\* 2 more \*/ }



type BetaAdvisorToolResultBlockParam struct { Type: "advisor\_tool\_result"; Content; ToolUseID; CacheControl }⁠



type BetaCodeExecutionToolResultBlockParam struct { Type: "code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }

Type CodeExecutionToolResult



Content [BetaCodeExecutionToolResultBlockParamContentUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaBashCodeExecutionToolResultBlockParam struct { Type: "bash\_code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }



type BetaTextEditorCodeExecutionToolResultBlockParam struct { Type: "text\_editor\_code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }



type BetaToolSearchToolResultBlockParam struct { Type: "tool\_search\_tool\_result"; Content; ToolUseID; CacheControl }



type BetaMCPToolUseBlockParam struct { Type: "mcp\_tool\_use"; ID; Input; /\* 3 more \*/ }⁠

Type MCPToolUse



ID string

pattern^[a-zA-Z0-9\_-]+$

Input map[string]any

Name string

ServerName string

The name of the MCP server



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaRequestMCPToolResultBlockParam struct { Type: "mcp\_tool\_result"; ToolUseID; CacheControl; /\* 2 more \*/ }⁠



type BetaContainerUploadBlockParam struct { Type: "container\_upload"; FileID; CacheControl }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

Type ContainerUpload

FileID string



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaCompactionBlockParam struct { Type: "compaction"; CacheControl; Content; /\* 3 more \*/ }⁠

A compaction block containing summary of previous context.

Users should round-trip these blocks from responses to subsequent requests
to maintain context across compaction boundaries.

When content is None, the block represents a failed compaction. The server
treats these as no-ops. Empty string content is not allowed.



type BetaRequestToolAdditionBlockParam struct { Type: "tool\_addition"; Tool; CacheControl }⁠

Mid-conversation directive to make a tool available.

`tool` is a reference to a tool (or MCP toolset) declared in the
request's `tools`. Under the `inline-tools-2026-09-15` beta it may
instead be a reference to a tool defined earlier in `messages`, or a
`tool_definition` object that carries an inline tool definition in
`definition` (the same object a `tools` entry holds). An `mcp_toolset`
definition also requires the `mcp-client-2026-09-15` beta. The tool is
offered to the model from this point in the conversation onward.



type BetaRequestToolRemovalBlockParam struct { Type: "tool\_removal"; Tool; CacheControl }⁠

Mid-conversation directive to withdraw a tool.

`tool` references a tool (or MCP toolset) by name: one declared in the
request's `tools` or defined earlier in `messages`. It is no longer
offered to the model from this point in the conversation onward.



type BetaMCPToolListingBlockParam struct { Type: "mcp\_tool\_listing"; MCPServerName; Tools }⁠

The tool listing an MCP server returned while an earlier response was
produced, as that response carried it. Send the assistant message back
unchanged, this block included, and the server uses this listing for the
matching `mcp_toolset` instead of asking the MCP server again.

Type MCPToolListing



MCPServerName string

The name of the MCP server this listing came from, as `mcp_servers` declares it.

minLength1

maxLength255



Tools [][BetaMCPToolParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

The server's tools, exactly as the response listed them.

InputSchema map[string]any

The tool's input schema as the MCP server lists it, verbatim.



Name string

The tool's name as the MCP server lists it (not prefixed with the server name).

minLength1

Description string Optional

The tool's description as the MCP server lists it.



type BetaFallbackBlockParam struct { Type: "fallback"; From; To; Trigger }⁠

A `fallback` block echoed back from a prior response.

Accepted in `messages[].content` and not rendered into the prompt; not
validated against the request's `fallbacks` chain or top-level `model`.

Echo the assistant turn back verbatim, including this block in its
original position. The block marks the boundary between content produced
before and after a fallback hop, and the server relies on that boundary
to validate the turn: when thinking runs flank the boundary, omitting
the block merges them into one span the server cannot validate (the
request is rejected), and moving it into the middle of a single run is
likewise rejected; between non-thinking blocks the block's placement has
no validation effect.

Type Fallback



From [BetaFallbackInfoParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Identifies one hop of a fallback transition.



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



To [BetaFallbackInfoParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Identifies one hop of a fallback transition.



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

Trigger any Optional

The response block's `trigger`, echoed verbatim. Accepted and ignored by the server; any object or `null` is allowed.



type BetaContentBlockSourceParam struct { Type: "content"; Content }

Type Content



Content BetaContentBlockSourceContentUnionParam

One of the following:

string



[][BetaContentBlockSourceContentUnionParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



type BetaTextBlockParam struct { Type: "text"; Text; CacheControl; Citations }

Type Text



Text string

minLength1



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [][BetaTextCitationParamUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

One of the following:



type BetaCitationCharLocationParam struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type CharLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndCharIndex int64



StartCharIndex int64

minimum0



type BetaCitationPageLocationParam struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type PageLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndPageNumber int64



StartPageNumber int64

minimum1



type BetaCitationContentBlockLocationParam struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type ContentBlockLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type BetaCitationWebSearchResultLocationParam struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }

Type WebSearchResultLocation

CitedText string

EncryptedIndex string



Title string

minLength1

maxLength512



URL string

minLength1



type BetaCitationSearchResultLocationParam struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }

Type SearchResultLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



SearchResultIndex int64

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

Source string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0

Title string



type BetaImageBlockParam struct { Type: "image"; Source; CacheControl; Transformations }

Type Image



Source BetaImageBlockParamSourceUnion

One of the following:



type BetaBase64ImageSourceParam struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte



MediaType BetaBase64ImageSourceMediaType

One of the following:

const BetaBase64ImageSourceMediaTypeImageJPEG BetaBase64ImageSourceMediaType = "image/jpeg"

const BetaBase64ImageSourceMediaTypeImagePNG BetaBase64ImageSourceMediaType = "image/png"

const BetaBase64ImageSourceMediaTypeImageGIF BetaBase64ImageSourceMediaType = "image/gif"

const BetaBase64ImageSourceMediaTypeImageWebP BetaBase64ImageSourceMediaType = "image/webp"



type BetaURLImageSourceParam struct { Type: "url"; URL }

Type URL

URL string



type BetaFileImageSourceParam struct { Type: "file"; FileID }

Type File

FileID string



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Transformations [BetaImageTransformationsParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



OversizedImage BetaImageTransformationsParamOversizedImage Optional

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

const BetaImageTransformationsParamOversizedImageDownsize BetaImageTransformationsParamOversizedImage = "downsize"

const BetaImageTransformationsParamOversizedImageError BetaImageTransformationsParamOversizedImage = "error"



type BetaContentBlockSourceContentUnionParam interface{…}

One of the following:



type BetaTextBlockParam struct { Type: "text"; Text; CacheControl; Citations }

Type Text



Text string

minLength1



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [][BetaTextCitationParamUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

One of the following:



type BetaCitationCharLocationParam struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type CharLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndCharIndex int64



StartCharIndex int64

minimum0



type BetaCitationPageLocationParam struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type PageLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndPageNumber int64



StartPageNumber int64

minimum1



type BetaCitationContentBlockLocationParam struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type ContentBlockLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type BetaCitationWebSearchResultLocationParam struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }

Type WebSearchResultLocation

CitedText string

EncryptedIndex string



Title string

minLength1

maxLength512



URL string

minLength1



type BetaCitationSearchResultLocationParam struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }

Type SearchResultLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



SearchResultIndex int64

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

Source string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0

Title string



type BetaImageBlockParam struct { Type: "image"; Source; CacheControl; Transformations }

Type Image



Source BetaImageBlockParamSourceUnion

One of the following:



type BetaBase64ImageSourceParam struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte



MediaType BetaBase64ImageSourceMediaType

One of the following:

const BetaBase64ImageSourceMediaTypeImageJPEG BetaBase64ImageSourceMediaType = "image/jpeg"

const BetaBase64ImageSourceMediaTypeImagePNG BetaBase64ImageSourceMediaType = "image/png"

const BetaBase64ImageSourceMediaTypeImageGIF BetaBase64ImageSourceMediaType = "image/gif"

const BetaBase64ImageSourceMediaTypeImageWebP BetaBase64ImageSourceMediaType = "image/webp"



type BetaURLImageSourceParam struct { Type: "url"; URL }

Type URL

URL string



type BetaFileImageSourceParam struct { Type: "file"; FileID }

Type File

FileID string



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Transformations [BetaImageTransformationsParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



OversizedImage BetaImageTransformationsParamOversizedImage Optional

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

const BetaImageTransformationsParamOversizedImageDownsize BetaImageTransformationsParamOversizedImage = "downsize"

const BetaImageTransformationsParamOversizedImageError BetaImageTransformationsParamOversizedImage = "error"



type BetaContextManagementConfigParam struct { Edits }



Edits []BetaContextManagementConfigEditUnionParam Optional

List of context management edits to apply

One of the following:



type BetaClearToolUses20250919EditParam struct { Type: "clear\_tool\_uses\_20250919"; ClearAtLeast; ClearToolInputs; /\* 3 more \*/ }



type BetaClearThinking20251015EditParam struct { Type: "clear\_thinking\_20251015"; Keep }⁠

Type ClearThinking20251015



Keep BetaClearThinking20251015EditKeepUnionParam Optional

Number of most recent assistant turns to keep thinking blocks for. Older turns will have their thinking blocks removed.

One of the following:



type BetaThinkingTurnsParam struct { Type: "thinking\_turns"; Value }

Type ThinkingTurns



Value int64

minimum1



type BetaAllThinkingTurnsParam struct { Type: "all" }

Type All

All



type BetaCompact20260112EditParam struct { Type: "compact\_20260112"; Instructions; PauseAfterCompaction; Trigger }⁠

Automatically compact older context when reaching the configured trigger threshold.

Type Compact20260112

Instructions string Optional

Additional instructions for summarization.

PauseAfterCompaction bool Optional

Whether to pause after compaction and return the compaction block to the user.



Trigger [BetaInputTokensTriggerParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

When to trigger compaction. Defaults to 150000 input tokens.

Type InputTokens



Value int64

minimum1



type BetaContextManagementResponse struct { AppliedEdits }



AppliedEdits []BetaContextManagementResponseAppliedEditUnion

List of context management edits that were applied.

One of the following:



type BetaClearToolUses20250919EditResponse struct { Type: "clear\_tool\_uses\_20250919"; ClearedInputTokens; ClearedToolUses }



Type ClearToolUses20250919

The type of context management edit applied.

defaultclear\_tool\_uses\_20250919



ClearedInputTokens int64

Number of input tokens cleared by this edit.

minimum0



ClearedToolUses int64

Number of tool uses that were cleared.

minimum0



type BetaClearThinking20251015EditResponse struct { Type: "clear\_thinking\_20251015"; ClearedInputTokens; ClearedThinkingTurns }⁠



Type ClearThinking20251015

The type of context management edit applied.

defaultclear\_thinking\_20251015



ClearedInputTokens int64

Number of input tokens cleared by this edit.

minimum0



ClearedThinkingTurns int64

Number of thinking turns that were cleared.

minimum0



type BetaCountTokensContextManagementResponse struct { OriginalInputTokens }

OriginalInputTokens int64

The original token count before context management was applied



type BetaDiagnostics struct { CacheMissReason }

Request-level diagnostics: why the prompt cache could not fully reuse
the prefix of the request named by `diagnostics.previous_message_id`.



CacheMissReason [BetaCacheMissReasonUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



type BetaCacheMissModelChanged struct { Type: "model\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `model` or `speed` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type ModelChanged

defaultmodel\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type BetaCacheMissSystemChanged struct { Type: "system\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `system` differs from the previous request's.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type SystemChanged

defaultsystem\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type BetaCacheMissToolsChanged struct { Type: "tools\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `tools` differ from the previous request's, for example because tools were added, removed, or reordered.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type ToolsChanged

defaulttools\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type BetaCacheMissMessagesChanged struct { Type: "messages\_changed"; CacheMissedInputTokens }

A `cache_miss_reason` for a request whose `messages` differ from the previous request's in an earlier entry, instead of only having entries appended. The `model`, `system`, and `tools` match.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type MessagesChanged

defaultmessages\_changed

CacheMissedInputTokens int64

Approximate number of input tokens that would have been read from cache had the prefix matched the previous request.



type BetaCacheMissPreviousMessageNotFound struct { Type: "previous\_message\_not\_found" }

A `cache_miss_reason` for when the API doesn't have a stored record of the request that `diagnostics.previous_message_id` references.

This doesn't mean that this request changed.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type PreviousMessageNotFound

defaultprevious\_message\_not\_found



type BetaCacheMissUnavailable struct { Type: "unavailable" }

A `cache_miss_reason` for when the API can't give a diagnosis. The request itself was processed normally.

This includes a request whose `model`, `system`, and `tools` match the previous request's but whose other prompt-affecting parameters, such as `thinking` or `tool_choice`, differ.

See the [cache diagnostics guide](https://platform.claude.com/docs/en/build-with-claude/cache-diagnostics) to learn what to change for each reason.



Type Unavailable

defaultunavailable



type BetaDiagnosticsParam struct { PreviousMessageID }

Request-level diagnostics. Currently carries the previous response
id for prompt-cache divergence reporting.



PreviousMessageID string Optional

The `id` (`msg_...`) from this client's previous /v1/messages response. The server compares that request's prompt fingerprint against this one and returns `diagnostics.cache_miss_reason` when the prompt-cache prefix could not be reused. Pass `null` on the first turn to opt in without a prior message to compare.

maxLength256



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaDocumentBlock struct { Type: "document"; Citations; Source; Title }



Type Document

defaultdocument



Citations [BetaCitationConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Citation configuration for the document



Enabled bool

defaultfalse



Source BetaDocumentBlockSourceUnion

One of the following:



type BetaBase64PDFSource struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte

MediaType ApplicationPDF



type BetaPlainTextSource struct { Type: "text"; Data; MediaType }

Type Text

Data string

MediaType TextPlain

Title string

The title of the document



type BetaEncryptedCodeExecutionResultBlock struct { Type: "encrypted\_code\_execution\_result"; Content; EncryptedStdout; /\* 2 more \*/ }

Code execution result with encrypted stdout for PFC + web\_search results.



Type EncryptedCodeExecutionResult

defaultencrypted\_code\_execution\_result



Content [][BetaCodeExecutionOutputBlock](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



Type CodeExecutionOutput

defaultcode\_execution\_output

FileID string

EncryptedStdout string

ReturnCode int64

Stderr string



type BetaEncryptedCodeExecutionResultBlockParam struct { Type: "encrypted\_code\_execution\_result"; Content; EncryptedStdout; /\* 2 more \*/ }

Code execution result with encrypted stdout for PFC + web\_search results.

Type EncryptedCodeExecutionResult



Content [][BetaCodeExecutionOutputBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type CodeExecutionOutput

FileID string

EncryptedStdout string

ReturnCode int64

Stderr string



type BetaFallbackBlock struct { Type: "fallback"; From; To; Trigger }

Marks the point in `content` where one model's output gives way to the next.

One block appears per hop where a preceding model actually ran this turn and
declined. A turn where no preceding model ran and declined has no such
boundary and carries no block — the signal for whether a fallback model
served the response is the presence of a `fallback_message` entry in
`usage.iterations`, not this block.

The block is treated like a server-tool content block for streaming: it
arrives via the standard `content_block_start` / `content_block_stop`
pair and carries no deltas.



Type Fallback

defaultfallback



From [BetaFallbackInfo](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

The model whose output ends at this point — the model that declined at this hop. When the declining hop is the requested model, its `model` echoes the top-level `model` string the caller sent (alias or canonical); when the declining hop is a fallback model, its `model` is that model's canonical id.



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



To [BetaFallbackInfo](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

The fallback model producing the content that follows this block. Its `model` is always the canonical id.



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



Trigger [BetaFallbackRefusalTrigger](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

What caused the `from` model to hand over at this hop.



Type Refusal

defaultrefusal



Category BetaFallbackRefusalTriggerCategory

The policy category that triggered the `from` model's refusal at this hop. `null` when the refusal doesn't map to a named category. Same vocabulary as `stop_details.category`.

One of the following:

const BetaFallbackRefusalTriggerCategoryCyber BetaFallbackRefusalTriggerCategory = "cyber"

The request could enable cyber harm, such as malware or exploit development. Benign cybersecurity work can also trigger this category.

const BetaFallbackRefusalTriggerCategoryBio BetaFallbackRefusalTriggerCategory = "bio"

The request could enable biological harm, such as dangerous lab methods. Beneficial life sciences work can also trigger this category.

const BetaFallbackRefusalTriggerCategoryFrontierLLM BetaFallbackRefusalTriggerCategory = "frontier\_llm"

The request could assist the development of competing AI models, which is restricted under [Anthropic's commercial terms](https://www.anthropic.com/legal/commercial-terms). Benign machine learning work can also trigger this category.

const BetaFallbackRefusalTriggerCategoryReasoningExtraction BetaFallbackRefusalTriggerCategory = "reasoning\_extraction"

The request asks the model to reproduce its internal reasoning in the response text. To get reasoning in a structured form instead, use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking).

const BetaFallbackRefusalTriggerCategoryGeneralHarms BetaFallbackRefusalTriggerCategory = "general\_harms"

The request could be related to an area that was determined as harmful. Benign work might sometimes trigger this category.



type BetaFallbackBlockParam struct { Type: "fallback"; From; To; Trigger }

A `fallback` block echoed back from a prior response.

Accepted in `messages[].content` and not rendered into the prompt; not
validated against the request's `fallbacks` chain or top-level `model`.

Echo the assistant turn back verbatim, including this block in its
original position. The block marks the boundary between content produced
before and after a fallback hop, and the server relies on that boundary
to validate the turn: when thinking runs flank the boundary, omitting
the block merges them into one span the server cannot validate (the
request is rejected), and moving it into the middle of a single run is
likewise rejected; between non-thinking blocks the block's placement has
no validation effect.

Type Fallback



From [BetaFallbackInfoParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Identifies one hop of a fallback transition.



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

const ModelClaudeHaiku5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-5-5"

Fastest model for high-volume, real-time tasks

const ModelClaudeSonnet5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5-5"

Efficient model for coding and agents

const ModelClaudeFable5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5-1"

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

const ModelClaudeOpus5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5-5"

Powerful intelligence for coding, knowledge work, and long-running agents

const ModelClaudeMythos5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5-1"

Our most capable model for cybersecurity and biology research, available through trusted access programs

const ModelClaudeSonnet5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5"

Efficient model for coding and agents

const ModelClaudeFable5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5"

Next generation of intelligence for the hardest knowledge work and coding problems

const ModelClaudeMythos5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5"

Most capable model for cybersecurity and biology research

const ModelClaudeOpus5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_8 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-8"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_7 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-7"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-6"

Powerful intelligence for long-running agents and coding

const ModelClaudeSonnet4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-6"

Best combination of speed and intelligence

const ModelClaudeHaiku4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5"

const ModelClaudeHaiku4\_5\_20251001 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5-20251001"

const ModelClaudeOpus4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_5\_20251101 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5-20251101"

Powerful intelligence for long-running agents and coding



const ModelClaudeMythosPreview [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-preview"⁠Deprecated

New class of intelligence, strongest in coding and cybersecurity

Will reach end-of-life on June 30, 2026. Please migrate to claude-mythos-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5\_20250929 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5-20250929"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



To [BetaFallbackInfoParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Identifies one hop of a fallback transition.



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

const ModelClaudeHaiku5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-5-5"

Fastest model for high-volume, real-time tasks

const ModelClaudeSonnet5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5-5"

Efficient model for coding and agents

const ModelClaudeFable5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5-1"

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

const ModelClaudeOpus5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5-5"

Powerful intelligence for coding, knowledge work, and long-running agents

const ModelClaudeMythos5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5-1"

Our most capable model for cybersecurity and biology research, available through trusted access programs

const ModelClaudeSonnet5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5"

Efficient model for coding and agents

const ModelClaudeFable5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5"

Next generation of intelligence for the hardest knowledge work and coding problems

const ModelClaudeMythos5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5"

Most capable model for cybersecurity and biology research

const ModelClaudeOpus5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_8 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-8"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_7 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-7"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-6"

Powerful intelligence for long-running agents and coding

const ModelClaudeSonnet4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-6"

Best combination of speed and intelligence

const ModelClaudeHaiku4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5"

const ModelClaudeHaiku4\_5\_20251001 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5-20251001"

const ModelClaudeOpus4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_5\_20251101 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5-20251101"

Powerful intelligence for long-running agents and coding



const ModelClaudeMythosPreview [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-preview"⁠Deprecated

New class of intelligence, strongest in coding and cybersecurity

Will reach end-of-life on June 30, 2026. Please migrate to claude-mythos-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5\_20250929 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5-20250929"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.

Trigger any Optional

The response block's `trigger`, echoed verbatim. Accepted and ignored by the server; any object or `null` is allowed.



type BetaFallbackCreditNotApplied struct { Type: "not\_applied"; Reason; RemoveToRedeem }

No reprice was applied; `reason` says why.



Type NotApplied

defaultnot\_applied



Reason BetaFallbackCreditNotAppliedReason

Why the reprice was not applied.

A closed enum; additions to the redemption-check vocabulary arrive as
deliberate schema updates.

One of the following:

const BetaFallbackCreditNotAppliedReasonBodyMismatch BetaFallbackCreditNotAppliedReason = "body\_mismatch"

const BetaFallbackCreditNotAppliedReasonContinuationExcluded BetaFallbackCreditNotAppliedReason = "continuation\_excluded"

const BetaFallbackCreditNotAppliedReasonContinuationOnly BetaFallbackCreditNotAppliedReason = "continuation\_only"

const BetaFallbackCreditNotAppliedReasonExpired BetaFallbackCreditNotAppliedReason = "expired"

const BetaFallbackCreditNotAppliedReasonInvalidTargetModel BetaFallbackCreditNotAppliedReason = "invalid\_target\_model"

const BetaFallbackCreditNotAppliedReasonNotEnabled BetaFallbackCreditNotAppliedReason = "not\_enabled"

const BetaFallbackCreditNotAppliedReasonRepriceUnavailable BetaFallbackCreditNotAppliedReason = "reprice\_unavailable"

const BetaFallbackCreditNotAppliedReasonTemporarilyUnavailable BetaFallbackCreditNotAppliedReason = "temporarily\_unavailable"

const BetaFallbackCreditNotAppliedReasonVariantFieldsPresent BetaFallbackCreditNotAppliedReason = "variant\_fields\_present"

const BetaFallbackCreditNotAppliedReasonWrongOrganization BetaFallbackCreditNotAppliedReason = "wrong\_organization"

const BetaFallbackCreditNotAppliedReasonWrongPlatform BetaFallbackCreditNotAppliedReason = "wrong\_platform"

const BetaFallbackCreditNotAppliedReasonWrongWorkspace BetaFallbackCreditNotAppliedReason = "wrong\_workspace"



RemoveToRedeem []string Optional

Request fields to remove before retrying, so the retry can redeem this
token.

Present exactly when `reason` is `variant_fields_present` — never null,
never an empty array; absent otherwise. Fields are named only from your own request, and only after
the sealed variant hash matched. A served best-effort retry has already
been billed at normal price; nothing redeems retroactively, but a corrected
re-send inside the token's five-minute window can still redeem.



type BetaFallbackCreditRedeemed struct { Type: "redeemed" }

The reprice was applied: the retry is billed as if the conversation
had been on the retry model all along.



Type Redeemed

defaultredeemed



type BetaFallbackCreditTokenParam struct { Token; Mode }

Object form of `fallback_credit_token`: the token plus a redemption
mode.

Requires `anthropic-beta: fallback-credit-2026-07-01`; without that
header the field accepts the bare string only. The bare string and the
mode-less object are equivalent (both select `strict`), so wrapping
an existing token changes nothing by itself.



Token string

The opaque `fallback_credit_token` from a prior refusal's `stop_details` — the same string the bare-string form carries.

minLength1

maxLength2048



Mode BetaFallbackCreditTokenParamMode Optional

How a failing token affects the retry. `strict` (the default, and the bare-string behavior): a failing redemption is a 400 and the retry is not served. `best_effort`: the retry is served either way — a token-layer failure no longer rejects the request; the retry proceeds at normal price and the outcome is reported on the response's `usage.fallback_credit`. Two failures stay hard in both modes: a malformed token, and combining `fallback_credit_token` with `fallbacks`.

One of the following:

const BetaFallbackCreditTokenParamModeStrict BetaFallbackCreditTokenParamMode = "strict"

const BetaFallbackCreditTokenParamModeBestEffort BetaFallbackCreditTokenParamMode = "best\_effort"



type BetaFallbackCreditUsage struct { Status }

Outcome of the `fallback_credit_token` presented on this request.



Status BetaFallbackCreditUsageStatusUnion

Whether the fallback-credit reprice was applied to this response's billing.

A union discriminated on `type`. `redeemed`: the retry is billed as if
the conversation had been on the retry model all along — including when the
resulting shift is zero because there was nothing to move. `not_applied`:
no reprice was applied; the arm's `reason` says why.

One of the following:



type BetaFallbackCreditRedeemed struct { Type: "redeemed" }

The reprice was applied: the retry is billed as if the conversation
had been on the retry model all along.



Type Redeemed

defaultredeemed



type BetaFallbackCreditNotApplied struct { Type: "not\_applied"; Reason; RemoveToRedeem }

No reprice was applied; `reason` says why.



Type NotApplied

defaultnot\_applied



Reason BetaFallbackCreditNotAppliedReason

Why the reprice was not applied.

A closed enum; additions to the redemption-check vocabulary arrive as
deliberate schema updates.

One of the following:

const BetaFallbackCreditNotAppliedReasonBodyMismatch BetaFallbackCreditNotAppliedReason = "body\_mismatch"

const BetaFallbackCreditNotAppliedReasonContinuationExcluded BetaFallbackCreditNotAppliedReason = "continuation\_excluded"

const BetaFallbackCreditNotAppliedReasonContinuationOnly BetaFallbackCreditNotAppliedReason = "continuation\_only"

const BetaFallbackCreditNotAppliedReasonExpired BetaFallbackCreditNotAppliedReason = "expired"

const BetaFallbackCreditNotAppliedReasonInvalidTargetModel BetaFallbackCreditNotAppliedReason = "invalid\_target\_model"

const BetaFallbackCreditNotAppliedReasonNotEnabled BetaFallbackCreditNotAppliedReason = "not\_enabled"

const BetaFallbackCreditNotAppliedReasonRepriceUnavailable BetaFallbackCreditNotAppliedReason = "reprice\_unavailable"

const BetaFallbackCreditNotAppliedReasonTemporarilyUnavailable BetaFallbackCreditNotAppliedReason = "temporarily\_unavailable"

const BetaFallbackCreditNotAppliedReasonVariantFieldsPresent BetaFallbackCreditNotAppliedReason = "variant\_fields\_present"

const BetaFallbackCreditNotAppliedReasonWrongOrganization BetaFallbackCreditNotAppliedReason = "wrong\_organization"

const BetaFallbackCreditNotAppliedReasonWrongPlatform BetaFallbackCreditNotAppliedReason = "wrong\_platform"

const BetaFallbackCreditNotAppliedReasonWrongWorkspace BetaFallbackCreditNotAppliedReason = "wrong\_workspace"



RemoveToRedeem []string Optional

Request fields to remove before retrying, so the retry can redeem this
token.

Present exactly when `reason` is `variant_fields_present` — never null,
never an empty array; absent otherwise. Fields are named only from your own request, and only after
the sealed variant hash matched. A served best-effort retry has already
been billed at normal price; nothing redeems retroactively, but a corrected
re-send inside the token's five-minute window can still redeem.



type BetaFallbackInfo struct { Model }

Identifies one hop of a fallback transition.



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

const ModelClaudeHaiku5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-5-5"

Fastest model for high-volume, real-time tasks

const ModelClaudeSonnet5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5-5"

Efficient model for coding and agents

const ModelClaudeFable5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5-1"

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

const ModelClaudeOpus5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5-5"

Powerful intelligence for coding, knowledge work, and long-running agents

const ModelClaudeMythos5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5-1"

Our most capable model for cybersecurity and biology research, available through trusted access programs

const ModelClaudeSonnet5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5"

Efficient model for coding and agents

const ModelClaudeFable5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5"

Next generation of intelligence for the hardest knowledge work and coding problems

const ModelClaudeMythos5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5"

Most capable model for cybersecurity and biology research

const ModelClaudeOpus5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_8 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-8"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_7 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-7"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-6"

Powerful intelligence for long-running agents and coding

const ModelClaudeSonnet4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-6"

Best combination of speed and intelligence

const ModelClaudeHaiku4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5"

const ModelClaudeHaiku4\_5\_20251001 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5-20251001"

const ModelClaudeOpus4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_5\_20251101 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5-20251101"

Powerful intelligence for long-running agents and coding



const ModelClaudeMythosPreview [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-preview"⁠Deprecated

New class of intelligence, strongest in coding and cybersecurity

Will reach end-of-life on June 30, 2026. Please migrate to claude-mythos-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5\_20250929 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5-20250929"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



type BetaFallbackInfoParam struct { Model }

Identifies one hop of a fallback transition.



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

const ModelClaudeHaiku5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-5-5"

Fastest model for high-volume, real-time tasks

const ModelClaudeSonnet5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5-5"

Efficient model for coding and agents

const ModelClaudeFable5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5-1"

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

const ModelClaudeOpus5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5-5"

Powerful intelligence for coding, knowledge work, and long-running agents

const ModelClaudeMythos5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5-1"

Our most capable model for cybersecurity and biology research, available through trusted access programs

const ModelClaudeSonnet5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5"

Efficient model for coding and agents

const ModelClaudeFable5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5"

Next generation of intelligence for the hardest knowledge work and coding problems

const ModelClaudeMythos5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5"

Most capable model for cybersecurity and biology research

const ModelClaudeOpus5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_8 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-8"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_7 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-7"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-6"

Powerful intelligence for long-running agents and coding

const ModelClaudeSonnet4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-6"

Best combination of speed and intelligence

const ModelClaudeHaiku4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5"

const ModelClaudeHaiku4\_5\_20251001 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5-20251001"

const ModelClaudeOpus4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_5\_20251101 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5-20251101"

Powerful intelligence for long-running agents and coding



const ModelClaudeMythosPreview [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-preview"⁠Deprecated

New class of intelligence, strongest in coding and cybersecurity

Will reach end-of-life on June 30, 2026. Please migrate to claude-mythos-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5\_20250929 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5-20250929"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



type BetaFallbackMessageIterationUsage struct { Type: "fallback\_message"; CacheCreation; CacheCreationInputTokens; /\* 4 more \*/ }

Token usage for the fallback-model attempt of a server-side fallback request.

The terminal entry of a fallback-served turn: when a fallback hop's
output is the returned message, the entry for the iteration that
completed it carries this type in place of `message`. A declined hop
and the serving hop's earlier tool-loop iterations produce `message`
entries. Whether a fallback model served the response is signalled by
the presence of this entry in `usage.iterations`.



Type FallbackMessage

Usage for the fallback-model attempt that served the response

defaultfallback\_message



CacheCreation [BetaCacheCreation](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Breakdown of cached tokens by TTL



Ephemeral1hInputTokens int64

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



Ephemeral5mInputTokens int64

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0



CacheCreationInputTokens int64

The number of input tokens used to create the cache entry.

default0

minimum0



CacheReadInputTokens int64

The number of input tokens read from the cache.

default0

minimum0



InputTokens int64

The number of input tokens which were used.

minimum0



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

const ModelClaudeHaiku5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-5-5"

Fastest model for high-volume, real-time tasks

const ModelClaudeSonnet5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5-5"

Efficient model for coding and agents

const ModelClaudeFable5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5-1"

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

const ModelClaudeOpus5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5-5"

Powerful intelligence for coding, knowledge work, and long-running agents

const ModelClaudeMythos5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5-1"

Our most capable model for cybersecurity and biology research, available through trusted access programs

const ModelClaudeSonnet5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5"

Efficient model for coding and agents

const ModelClaudeFable5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5"

Next generation of intelligence for the hardest knowledge work and coding problems

const ModelClaudeMythos5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5"

Most capable model for cybersecurity and biology research

const ModelClaudeOpus5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_8 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-8"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_7 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-7"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-6"

Powerful intelligence for long-running agents and coding

const ModelClaudeSonnet4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-6"

Best combination of speed and intelligence

const ModelClaudeHaiku4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5"

const ModelClaudeHaiku4\_5\_20251001 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5-20251001"

const ModelClaudeOpus4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_5\_20251101 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5-20251101"

Powerful intelligence for long-running agents and coding



const ModelClaudeMythosPreview [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-preview"⁠Deprecated

New class of intelligence, strongest in coding and cybersecurity

Will reach end-of-life on June 30, 2026. Please migrate to claude-mythos-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5\_20250929 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5-20250929"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



OutputTokens int64

The number of output tokens which were used.

minimum0



type BetaFallbackParam struct { Model; MaxTokens; OutputConfig; /\* 2 more \*/ }

One entry in the `fallbacks` chain on a `/v1/messages` request.

`model` is required. The override fields (`max_tokens`, `thinking`,
`output_config`, and `speed`) set the corresponding parameter for this
attempt only and are validated as if the request were made to `model`.
Any other key is rejected at parse time.



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



MaxTokens int64 Optional

The `max_tokens` for the fallback attempt that uses this `fallbacks` entry's `model`, in place of the request's `max_tokens`. If you leave it out or set it to `null`, the attempt uses the request's `max_tokens`.

See the [refusals and fallback guide](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback) to learn more about fallback entries.



OutputConfig [BetaOutputConfigParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Output parameters for the fallback attempt that uses this `fallbacks` entry's `model`, combined with the request's `output_config` one field at a time.

- `format`: If you leave it out, the attempt uses the request's `format`. If you set it to `null`, the attempt runs without a format.
- `effort`: If you leave it out, the attempt uses the request's `effort` when `model` supports that level with the attempt's `thinking`. If the request doesn't set `effort`, if `model` doesn't support the level, or if you set `effort` to `null`, the attempt runs at the default effort of `model`.
- `task_budget`: If you leave it out, the attempt uses the request's `task_budget` when `model` accepts a task budget of that size. If the request doesn't set `task_budget`, if `model` doesn't accept it, or if you set `task_budget` to `null`, the attempt runs without a task budget.

Set `output_config` to `null` to run the attempt without a format or a task budget, at the default effort of `model`.

These rules apply with the `server-side-fallback-2026-07-01` beta header.



Speed BetaFallbackParamSpeed Optional

The inference speed mode for the fallback attempt that uses this `fallbacks` entry's `model`. If you leave it out, the attempt runs at `fast` speed only when the request sets `speed` to `fast` and your organization can use fast mode on `model`.

Otherwise, or when you set this field to `null`, the attempt runs at `standard` speed.

These rules apply with the `server-side-fallback-2026-07-01` beta header.

One of the following:

const BetaFallbackParamSpeedStandard BetaFallbackParamSpeed = "standard"

const BetaFallbackParamSpeedFast BetaFallbackParamSpeed = "fast"



Thinking BetaFallbackParamThinkingUnion Optional

The thinking configuration for the fallback attempt that uses this `fallbacks` entry's `model`. If you leave it out, the attempt uses the request's `thinking` when `model` supports that thinking `type`.

If you leave it out and the request's thinking `type` is `between_tools` but `model` doesn't support `between_tools`, the attempt uses `disabled` if `model` supports it. Otherwise, if `model` doesn't support the request's thinking `type`, if the request doesn't set `thinking`, or if you set this field to `null`, the attempt uses the thinking `type` that `model` uses when a request leaves out `thinking`. The request's `thinking.display` still applies where `model` allows it.

These rules apply with the `server-side-fallback-2026-07-01` beta header.

One of the following:



type BetaThinkingConfigEnabledParam struct { Type: "enabled"; BudgetTokens; BlockBinding; Display }



type BetaThinkingConfigDisabledParam struct { Type: "disabled" }

Type Disabled



type BetaThinkingConfigBetweenToolsParam struct { Type: "between\_tools" }

Type BetweenTools



type BetaThinkingConfigAdaptiveParam struct { Type: "adaptive"; BlockBinding; Display }

Type Adaptive



BlockBinding [BetaThinkingBlockBindingParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Controls for block binding: what happens when a thinking block this request sends back fails the conversation check. `null`, absent or an empty object means every default.



PrefixMismatchBehavior [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

"error" (default) | "drop\_block". What happens when a thinking block in `messages` fails the conversation check (it was created in a different conversation, or the messages before it have changed since). "error" fails the request with a 400 error. "drop\_block" removes the failing blocks and the request proceeds; each removal is reported in `input_transformations`.

One of the following:

const BetaThinkingPrefixMismatchBehaviorError [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "error"

const BetaThinkingPrefixMismatchBehaviorDropBlock [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "drop\_block"



Display BetaThinkingConfigAdaptiveDisplay Optional

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

const BetaThinkingConfigAdaptiveDisplaySummarized BetaThinkingConfigAdaptiveDisplay = "summarized"

const BetaThinkingConfigAdaptiveDisplayOmitted BetaThinkingConfigAdaptiveDisplay = "omitted"

const BetaThinkingConfigAdaptiveDisplayUpdates BetaThinkingConfigAdaptiveDisplay = "updates"⁠



type BetaFallbackRefusalTrigger struct { Type: "refusal"; Category }

The `from` model declined for policy reasons.



Type Refusal

defaultrefusal



Category BetaFallbackRefusalTriggerCategory

The policy category that triggered the `from` model's refusal at this hop. `null` when the refusal doesn't map to a named category. Same vocabulary as `stop_details.category`.

One of the following:

const BetaFallbackRefusalTriggerCategoryCyber BetaFallbackRefusalTriggerCategory = "cyber"

The request could enable cyber harm, such as malware or exploit development. Benign cybersecurity work can also trigger this category.

const BetaFallbackRefusalTriggerCategoryBio BetaFallbackRefusalTriggerCategory = "bio"

The request could enable biological harm, such as dangerous lab methods. Beneficial life sciences work can also trigger this category.

const BetaFallbackRefusalTriggerCategoryFrontierLLM BetaFallbackRefusalTriggerCategory = "frontier\_llm"

The request could assist the development of competing AI models, which is restricted under [Anthropic's commercial terms](https://www.anthropic.com/legal/commercial-terms). Benign machine learning work can also trigger this category.

const BetaFallbackRefusalTriggerCategoryReasoningExtraction BetaFallbackRefusalTriggerCategory = "reasoning\_extraction"

The request asks the model to reproduce its internal reasoning in the response text. To get reasoning in a structured form instead, use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking).

const BetaFallbackRefusalTriggerCategoryGeneralHarms BetaFallbackRefusalTriggerCategory = "general\_harms"

The request could be related to an area that was determined as harmful. Benign work might sometimes trigger this category.



type BetaFallbacksParamUnion interface{…}

Opt-in server-side retry on one or more substitute models when the requested model declines for policy reasons. Tried in order: if the first entry also declines, the second is tried, and so on. Some models don't support fallbacks; on those models, a list of fallback models returns a 400 error. See [Server-side fallback](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback). The string "default" requests the requested model's server-defined default fallback configuration. On a model that doesn't support fallbacks, the request runs on the requested model alone, so a declined request stays declined.

One of the following:



[][BetaFallbackParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



MaxTokens int64 Optional

The `max_tokens` for the fallback attempt that uses this `fallbacks` entry's `model`, in place of the request's `max_tokens`. If you leave it out or set it to `null`, the attempt uses the request's `max_tokens`.

See the [refusals and fallback guide](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback) to learn more about fallback entries.



OutputConfig [BetaOutputConfigParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Output parameters for the fallback attempt that uses this `fallbacks` entry's `model`, combined with the request's `output_config` one field at a time.

- `format`: If you leave it out, the attempt uses the request's `format`. If you set it to `null`, the attempt runs without a format.
- `effort`: If you leave it out, the attempt uses the request's `effort` when `model` supports that level with the attempt's `thinking`. If the request doesn't set `effort`, if `model` doesn't support the level, or if you set `effort` to `null`, the attempt runs at the default effort of `model`.
- `task_budget`: If you leave it out, the attempt uses the request's `task_budget` when `model` accepts a task budget of that size. If the request doesn't set `task_budget`, if `model` doesn't accept it, or if you set `task_budget` to `null`, the attempt runs without a task budget.

Set `output_config` to `null` to run the attempt without a format or a task budget, at the default effort of `model`.

These rules apply with the `server-side-fallback-2026-07-01` beta header.



Speed BetaFallbackParamSpeed Optional

The inference speed mode for the fallback attempt that uses this `fallbacks` entry's `model`. If you leave it out, the attempt runs at `fast` speed only when the request sets `speed` to `fast` and your organization can use fast mode on `model`.

Otherwise, or when you set this field to `null`, the attempt runs at `standard` speed.

These rules apply with the `server-side-fallback-2026-07-01` beta header.

One of the following:

const BetaFallbackParamSpeedStandard BetaFallbackParamSpeed = "standard"

const BetaFallbackParamSpeedFast BetaFallbackParamSpeed = "fast"



Thinking BetaFallbackParamThinkingUnion Optional

The thinking configuration for the fallback attempt that uses this `fallbacks` entry's `model`. If you leave it out, the attempt uses the request's `thinking` when `model` supports that thinking `type`.

If you leave it out and the request's thinking `type` is `between_tools` but `model` doesn't support `between_tools`, the attempt uses `disabled` if `model` supports it. Otherwise, if `model` doesn't support the request's thinking `type`, if the request doesn't set `thinking`, or if you set this field to `null`, the attempt uses the thinking `type` that `model` uses when a request leaves out `thinking`. The request's `thinking.display` still applies where `model` allows it.

These rules apply with the `server-side-fallback-2026-07-01` beta header.

One of the following:



type BetaThinkingConfigEnabledParam struct { Type: "enabled"; BudgetTokens; BlockBinding; Display }



type BetaThinkingConfigDisabledParam struct { Type: "disabled" }

Type Disabled



type BetaThinkingConfigBetweenToolsParam struct { Type: "between\_tools" }

Type BetweenTools



type BetaThinkingConfigAdaptiveParam struct { Type: "adaptive"; BlockBinding; Display }

Type Adaptive



BlockBinding [BetaThinkingBlockBindingParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Controls for block binding: what happens when a thinking block this request sends back fails the conversation check. `null`, absent or an empty object means every default.



PrefixMismatchBehavior [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

"error" (default) | "drop\_block". What happens when a thinking block in `messages` fails the conversation check (it was created in a different conversation, or the messages before it have changed since). "error" fails the request with a 400 error. "drop\_block" removes the failing blocks and the request proceeds; each removal is reported in `input_transformations`.

One of the following:

const BetaThinkingPrefixMismatchBehaviorError [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "error"

const BetaThinkingPrefixMismatchBehaviorDropBlock [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "drop\_block"



Display BetaThinkingConfigAdaptiveDisplay Optional

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

const BetaThinkingConfigAdaptiveDisplaySummarized BetaThinkingConfigAdaptiveDisplay = "summarized"

const BetaThinkingConfigAdaptiveDisplayOmitted BetaThinkingConfigAdaptiveDisplay = "omitted"

const BetaThinkingConfigAdaptiveDisplayUpdates BetaThinkingConfigAdaptiveDisplay = "updates"⁠

Default



type BetaFileDocumentSourceParam struct { Type: "file"; FileID }

Type File

FileID string



type BetaFileImageSourceParam struct { Type: "file"; FileID }

Type File

FileID string



type BetaImageBlockParam struct { Type: "image"; Source; CacheControl; Transformations }

Type Image



Source BetaImageBlockParamSourceUnion

One of the following:



type BetaBase64ImageSourceParam struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte



MediaType BetaBase64ImageSourceMediaType

One of the following:

const BetaBase64ImageSourceMediaTypeImageJPEG BetaBase64ImageSourceMediaType = "image/jpeg"

const BetaBase64ImageSourceMediaTypeImagePNG BetaBase64ImageSourceMediaType = "image/png"

const BetaBase64ImageSourceMediaTypeImageGIF BetaBase64ImageSourceMediaType = "image/gif"

const BetaBase64ImageSourceMediaTypeImageWebP BetaBase64ImageSourceMediaType = "image/webp"



type BetaURLImageSourceParam struct { Type: "url"; URL }

Type URL

URL string



type BetaFileImageSourceParam struct { Type: "file"; FileID }

Type File

FileID string



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Transformations [BetaImageTransformationsParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



OversizedImage BetaImageTransformationsParamOversizedImage Optional

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

const BetaImageTransformationsParamOversizedImageDownsize BetaImageTransformationsParamOversizedImage = "downsize"

const BetaImageTransformationsParamOversizedImageError BetaImageTransformationsParamOversizedImage = "error"



type BetaImageTransformationsParam struct { OversizedImage }

Configures the transformations the server applies to this image before the model observes it. Each key names a condition the server transforms images for; its value selects the transformation applied. Omitted keys keep their default behavior, and an empty object is equivalent to omitting the field.



OversizedImage BetaImageTransformationsParamOversizedImage Optional

What the server does when this image exceeds the model's maximum image size. `"downsize"` (the default) scales the image down to fit, which changes the dimensions the model observes without telling you. `"error"` instead rejects the request with a 400 error naming the image's dimensions and the largest dimensions that fit, so you can scale the image deliberately — your image is never silently scaled down.

One of the following:

const BetaImageTransformationsParamOversizedImageDownsize BetaImageTransformationsParamOversizedImage = "downsize"

const BetaImageTransformationsParamOversizedImageError BetaImageTransformationsParamOversizedImage = "error"



type BetaInputJSONDelta struct { Type: "input\_json\_delta"; PartialJSON }



Type InputJSONDelta

defaultinput\_json\_delta

PartialJSON string



type BetaInputTokensClearAtLeastParam struct { Type: "input\_tokens"; Value }

Type InputTokens



Value int64

minimum0



type BetaInputTokensTriggerParam struct { Type: "input\_tokens"; Value }

Type InputTokens



Value int64

minimum1



type BetaInputTransformationUnion interface{…}

One entry of `input_transformations`: either a change the API made to the
request's input before showing it to the model, or a block that failed a
binding check and was still shown to the model unchanged. The `type` field
says which.

One of the following:



type BetaThinkingDroppedInputTransformation struct { Type: "thinking\_dropped"; Path; Reason }



Type ThinkingDropped

Always `thinking_dropped` for this entry type.

defaultthinking\_dropped

Path string

Where the removed block was in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



Reason BetaThinkingDroppedInputTransformationReason

Which binding check removed the block: `model_binding_mismatch` — it was
created by a model whose reasoning the requested model may not read;
`prefix_binding_mismatch` — the conversation before it differs from the
conversation it was created in (the rest of that turn's consecutive thinking
blocks are removed with it, each with this reason);
`organization_binding_mismatch` — it was created under a different
organization (an Anthropic organization, AWS account or Google Cloud project)
and this organization is not one of its additional organizations;
`end_user_binding_mismatch` — it was created for a different end user, or
was removed by the consumer-organization binding. A block that would fail
several checks reports one reason, in this order of precedence:
`organization_binding_mismatch`, `end_user_binding_mismatch`,
`model_binding_mismatch`, `prefix_binding_mismatch`.

One of the following:

const BetaThinkingDroppedInputTransformationReasonModelBindingMismatch BetaThinkingDroppedInputTransformationReason = "model\_binding\_mismatch"

const BetaThinkingDroppedInputTransformationReasonPrefixBindingMismatch BetaThinkingDroppedInputTransformationReason = "prefix\_binding\_mismatch"

const BetaThinkingDroppedInputTransformationReasonOrganizationBindingMismatch BetaThinkingDroppedInputTransformationReason = "organization\_binding\_mismatch"

const BetaThinkingDroppedInputTransformationReasonEndUserBindingMismatch BetaThinkingDroppedInputTransformationReason = "end\_user\_binding\_mismatch"



type BetaThinkingMismatchAllowedInputTransformation struct { Type: "thinking\_mismatch\_allowed"; Path; Reason }



Type ThinkingMismatchAllowed

Always `thinking_mismatch_allowed` for this entry type.

defaultthinking\_mismatch\_allowed

Path string

Where the block is in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



Reason BetaThinkingMismatchAllowedInputTransformationReason

Which binding check the block failed; the block was shown to the model all
the same. Always `prefix_binding_mismatch` today — the conversation before
the block differs from the conversation it was created in, or the block
carries no record of one on a model that requires it. Were the check
enforced for this request, the block would have been removed or the request
rejected (`thinking.block_binding.prefix_mismatch_behavior`). A removal also
takes the rest of that turn's consecutive thinking blocks, whereas here each
block is checked on its own, so `thinking_mismatch_allowed` entries are a
lower bound on what enforcement would remove.

One of the following:

const BetaThinkingMismatchAllowedInputTransformationReasonModelBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "model\_binding\_mismatch"

const BetaThinkingMismatchAllowedInputTransformationReasonPrefixBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "prefix\_binding\_mismatch"

const BetaThinkingMismatchAllowedInputTransformationReasonOrganizationBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "organization\_binding\_mismatch"

const BetaThinkingMismatchAllowedInputTransformationReasonEndUserBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "end\_user\_binding\_mismatch"



type BetaIterationsUsage []BetaIterationsUsageItemUnion

Per-iteration token usage breakdown.

Each entry represents one sampling iteration, with its own input/output token counts and cache statistics, discriminated by `type`. For `message` entries (model sampling iterations, such as the turns of a server-side tool use loop), this allows you to:

- Calculate the context window size from the last `message` entry
- Understand token accumulation across server-side tool use loops

A `compaction` entry reports the token usage of the compaction operation itself — the server-side request that summarizes the context being closed — NOT the size of the context that was compacted away, and its token counts can be much smaller than that closed context (for example, a compaction that closes a ~200k-token context can report only a few thousand tokens). Do not derive the context window size from a `compaction` entry, even when it is the last entry. A `compaction` entry's tokens are not included in the top-level `usage` fields. When an input-token trigger is in effect (the default — 150,000 tokens unless configured otherwise), each `compaction` entry closes a context that had reached at least that threshold, though the context can exceed it by the final iteration's output and tool results.

One of the following:



type BetaMessageIterationUsage struct { Type: "message"; CacheCreation; CacheCreationInputTokens; /\* 4 more \*/ }

Token usage for a sampling iteration.



Type Message

Usage for a sampling iteration

defaultmessage



CacheCreation [BetaCacheCreation](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Breakdown of cached tokens by TTL



Ephemeral1hInputTokens int64

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



Ephemeral5mInputTokens int64

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0



CacheCreationInputTokens int64

The number of input tokens used to create the cache entry.

default0

minimum0



CacheReadInputTokens int64

The number of input tokens read from the cache.

default0

minimum0



InputTokens int64

The number of input tokens which were used.

minimum0



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



OutputTokens int64

The number of output tokens which were used.

minimum0



type BetaCompactionIterationUsage struct { Type: "compaction"; CacheCreation; CacheCreationInputTokens; /\* 3 more \*/ }

Token usage for a compaction iteration.



Type Compaction

Usage for a compaction iteration

defaultcompaction



CacheCreation [BetaCacheCreation](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Breakdown of cached tokens by TTL



Ephemeral1hInputTokens int64

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



Ephemeral5mInputTokens int64

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0



CacheCreationInputTokens int64

The number of input tokens used to create the cache entry.

default0

minimum0



CacheReadInputTokens int64

The number of input tokens read from the cache.

default0

minimum0



InputTokens int64

The number of input tokens which were used.

minimum0



OutputTokens int64

The number of output tokens which were used.

minimum0



type BetaAdvisorMessageIterationUsage struct { Type: "advisor\_message"; CacheCreation; CacheCreationInputTokens; /\* 4 more \*/ }⁠

Token usage for an advisor sub-inference iteration.



Type AdvisorMessage

Usage for an advisor sub-inference iteration

defaultadvisor\_message



CacheCreation [BetaCacheCreation](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Breakdown of cached tokens by TTL



Ephemeral1hInputTokens int64

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



Ephemeral5mInputTokens int64

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0



CacheCreationInputTokens int64

The number of input tokens used to create the cache entry.

default0

minimum0



CacheReadInputTokens int64

The number of input tokens read from the cache.

default0

minimum0



InputTokens int64

The number of input tokens which were used.

minimum0



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



OutputTokens int64

The number of output tokens which were used.

minimum0



type BetaFallbackMessageIterationUsage struct { Type: "fallback\_message"; CacheCreation; CacheCreationInputTokens; /\* 4 more \*/ }⁠

Token usage for the fallback-model attempt of a server-side fallback request.

The terminal entry of a fallback-served turn: when a fallback hop's
output is the returned message, the entry for the iteration that
completed it carries this type in place of `message`. A declined hop
and the serving hop's earlier tool-loop iterations produce `message`
entries. Whether a fallback model served the response is signalled by
the presence of this entry in `usage.iterations`.



Type FallbackMessage

Usage for the fallback-model attempt that served the response

defaultfallback\_message



CacheCreation [BetaCacheCreation](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Breakdown of cached tokens by TTL



Ephemeral1hInputTokens int64

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



Ephemeral5mInputTokens int64

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0



CacheCreationInputTokens int64

The number of input tokens used to create the cache entry.

default0

minimum0



CacheReadInputTokens int64

The number of input tokens read from the cache.

default0

minimum0



InputTokens int64

The number of input tokens which were used.

minimum0



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



OutputTokens int64

The number of output tokens which were used.

minimum0



type BetaJSONOutputFormatParam struct { Type: "json\_schema"; Schema }

Type JSONSchema

Schema map[string]any

The JSON schema of the format



type BetaMCPTool struct { InputSchema; Name; Description }

A tool as an MCP server lists it: its name on that server, its
description, and its input schema.

InputSchema map[string]any

Name string

Description string Optional



type BetaMCPToolConfig struct { DeferLoading; Enabled }

Configuration for a specific tool in an MCP toolset.

DeferLoading bool Optional

Enabled bool Optional



type BetaMCPToolDefaultConfig struct { DeferLoading; Enabled }

Default configuration for tools in an MCP toolset.

DeferLoading bool Optional

Enabled bool Optional



type BetaMCPToolListingBlock struct { Type: "mcp\_tool\_listing"; MCPServerName; Tools }

The tool listing the server fetched from an MCP server while producing
this response. Send the assistant message back unchanged, this block
included, so later requests use this listing instead of asking the MCP
server again.



Type MCPToolListing

defaultmcp\_tool\_listing

MCPServerName string



Tools [][BetaMCPTool](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

InputSchema map[string]any

Name string

Description string Optional



type BetaMCPToolListingBlockParam struct { Type: "mcp\_tool\_listing"; MCPServerName; Tools }

The tool listing an MCP server returned while an earlier response was
produced, as that response carried it. Send the assistant message back
unchanged, this block included, and the server uses this listing for the
matching `mcp_toolset` instead of asking the MCP server again.

Type MCPToolListing



MCPServerName string

The name of the MCP server this listing came from, as `mcp_servers` declares it.

minLength1

maxLength255



Tools [][BetaMCPToolParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

The server's tools, exactly as the response listed them.

InputSchema map[string]any

The tool's input schema as the MCP server lists it, verbatim.



Name string

The tool's name as the MCP server lists it (not prefixed with the server name).

minLength1

Description string Optional

The tool's description as the MCP server lists it.



type BetaMCPToolParamResp struct { InputSchema; Name; Description }

A tool as an MCP server lists it: its name on that server, its
description, and its input schema.

InputSchema map[string]any

The tool's input schema as the MCP server lists it, verbatim.



Name string

The tool's name as the MCP server lists it (not prefixed with the server name).

minLength1

Description string Optional

The tool's description as the MCP server lists it.



type BetaMCPToolResultBlock struct { Type: "mcp\_tool\_result"; Content; IsError; ToolUseID }



Type MCPToolResult

defaultmcp\_tool\_result



Content BetaMCPToolResultBlockContentUnion

One of the following:

string



[][BetaTextBlock](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



Type Text

defaulttext



Citations [][BetaTextCitationUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Citations supporting the text block.

The type of citation returned will depend on the type of document being cited. Citing a PDF results in `page_location`, plain text results in `char_location`, and content document results in `content_block_location`.

One of the following:



type BetaCitationCharLocation struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type CharLocation

defaultchar\_location

CitedText string



DocumentIndex int64

minimum0

DocumentTitle string

EndCharIndex int64

FileID string



StartCharIndex int64

minimum0



type BetaCitationPageLocation struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type PageLocation

defaultpage\_location

CitedText string



DocumentIndex int64

minimum0

DocumentTitle string

EndPageNumber int64

FileID string



StartPageNumber int64

minimum1



type BetaCitationContentBlockLocation struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type ContentBlockLocation

defaultcontent\_block\_location



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0

DocumentTitle string



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

FileID string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type BetaCitationsWebSearchResultLocation struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }



Type WebSearchResultLocation

defaultweb\_search\_result\_location

CitedText string

EncryptedIndex string



Title string

maxLength512

URL string



type BetaCitationSearchResultLocation struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }



Type SearchResultLocation

defaultsearch\_result\_location



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



SearchResultIndex int64

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

Source string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0

Title string

Text string



IsError bool

defaultfalse



ToolUseID string

pattern^[a-zA-Z0-9\_-]+$



type BetaMCPToolUseBlock struct { Type: "mcp\_tool\_use"; ID; Input; /\* 2 more \*/ }



Type MCPToolUse

defaultmcp\_tool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$

Input map[string]any

Name string

The name of the MCP tool

ServerName string

The name of the MCP server



type BetaMCPToolUseBlockParam struct { Type: "mcp\_tool\_use"; ID; Input; /\* 3 more \*/ }

Type MCPToolUse



ID string

pattern^[a-zA-Z0-9\_-]+$

Input map[string]any

Name string

ServerName string

The name of the MCP server



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaMCPToolset struct { Type: "mcp\_toolset"; MCPServerName; CacheControl; /\* 3 more \*/ }

Configuration for a group of tools from an MCP server.

Allows configuring enabled status and defer\_loading for all tools
from an MCP server, with optional per-tool overrides.

Type MCPToolset



MCPServerName string

Name of the MCP server to configure tools for

minLength1

maxLength255



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Configs map[string][BetaMCPToolConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Configuration overrides for specific tools, keyed by tool name

DeferLoading bool Optional

Enabled bool Optional



DefaultConfig [BetaMCPToolDefaultConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Default configuration applied to all tools from this server

DeferLoading bool Optional

Enabled bool Optional



Tools [][BetaMCPToolParamResp](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

The server's tool listing, pinned: when present, the server is not asked for its tools before sampling and exactly these entries, with `default_config` and `configs` applied, are the toolset's tools. Copy it from the `mcp_tool_listing` block of an earlier response.

InputSchema map[string]any

The tool's input schema as the MCP server lists it, verbatim.



Name string

The tool's name as the MCP server lists it (not prefixed with the server name).

minLength1

Description string Optional

The tool's description as the MCP server lists it.



type BetaMemoryTool20250818 struct { Type: "memory\_20250818"; Name; AllowedCallers; /\* 4 more \*/ }

Type Memory20250818



Name Memory

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaMemoryTool20250818CommandUnion interface{…}

One of the following:



type BetaMemoryTool20250818ViewCommand struct { Command; Path; ViewRange }



Command View

Command type identifier

defaultview

Path string

Path to directory or file to view



ViewRange []int64 Optional

Optional line range for viewing specific lines

minItems2

maxItems2



type BetaMemoryTool20250818CreateCommand struct { Command; FileText; Path }



Command Create

Command type identifier

defaultcreate

FileText string

Content to write to the file

Path string

Path where the file should be created



type BetaMemoryTool20250818StrReplaceCommand struct { Command; NewStr; OldStr; Path }



Command StrReplace

Command type identifier

defaultstr\_replace

NewStr string

Text to replace with

OldStr string

Text to search for and replace

Path string

Path to the file where text should be replaced



type BetaMemoryTool20250818InsertCommand struct { Command; InsertLine; InsertText; Path }



Command Insert

Command type identifier

defaultinsert



InsertLine int64

Line number where text should be inserted

minimum1

InsertText string

Text to insert at the specified line

Path string

Path to the file where text should be inserted



type BetaMemoryTool20250818DeleteCommand struct { Command; Path }



Command Delete

Command type identifier

defaultdelete

Path string

Path to the file or directory to delete



type BetaMemoryTool20250818RenameCommand struct { Command; NewPath; OldPath }



Command Rename

Command type identifier

defaultrename

NewPath string

New path for the file or directory

OldPath string

Current path of the file or directory



type BetaMemoryTool20250818CreateCommand struct { Command; FileText; Path }



Command Create

Command type identifier

defaultcreate

FileText string

Content to write to the file

Path string

Path where the file should be created



type BetaMemoryTool20250818DeleteCommand struct { Command; Path }



Command Delete

Command type identifier

defaultdelete

Path string

Path to the file or directory to delete



type BetaMemoryTool20250818InsertCommand struct { Command; InsertLine; InsertText; Path }



Command Insert

Command type identifier

defaultinsert



InsertLine int64

Line number where text should be inserted

minimum1

InsertText string

Text to insert at the specified line

Path string

Path to the file where text should be inserted



type BetaMemoryTool20250818RenameCommand struct { Command; NewPath; OldPath }



Command Rename

Command type identifier

defaultrename

NewPath string

New path for the file or directory

OldPath string

Current path of the file or directory



type BetaMemoryTool20250818StrReplaceCommand struct { Command; NewStr; OldStr; Path }



Command StrReplace

Command type identifier

defaultstr\_replace

NewStr string

Text to replace with

OldStr string

Text to search for and replace

Path string

Path to the file where text should be replaced



type BetaMemoryTool20250818ViewCommand struct { Command; Path; ViewRange }



Command View

Command type identifier

defaultview

Path string

Path to directory or file to view



ViewRange []int64 Optional

Optional line range for viewing specific lines

minItems2

maxItems2



type BetaMessage struct { Type: "message"; ID; Container; /\* 10 more \*/ }



Type Message

Object type.

For Messages, this is always `"message"`.

defaultmessage



ID string

Unique object identifier.

The format and length of IDs may change over time.



Container [BetaContainer](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

ID string

Identifier for the container used in this request



ExpiresAt Time

The time at which the container will expire.

formatdate-time



Skills [][BetaContainerSkill](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Skills loaded in the container



Type BetaContainerSkillType

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

const BetaContainerSkillTypeAnthropic BetaContainerSkillType = "anthropic"

const BetaContainerSkillTypeCustom BetaContainerSkillType = "custom"



SkillID string

Skill ID

minLength1

maxLength64



Version string

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



Content [][BetaContentBlockUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Content generated by the model.

This is an array of content blocks, each of which has a `type` that determines its shape.

Example:

```
[{"type": "text", "text": "Hi, I'm Claude."}]
```

If the request input `messages` ended with an `assistant` turn, then the response `content` will continue directly from that last turn. You can use this to constrain the model's output.

For example, if the input `messages` were:

```
[
  {"role": "user", "content": "What's the Greek name for Sun? (A) Sol (B) Helios (C) Sun"},
  {"role": "assistant", "content": "The best answer is ("}
]
```

Then the response `content` might be:

```
[{"type": "text", "text": "B)"}]
```

One of the following:



type BetaTextBlock struct { Type: "text"; Citations; Text }



type BetaThinkingBlock struct { Type: "thinking"; Signature; Thinking }



Type Thinking

defaultthinking



Signature string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

Thinking string

The text of Claude's thinking process for this block.



type BetaRedactedThinkingBlock struct { Type: "redacted\_thinking"; Data }



Type RedactedThinking

defaultredacted\_thinking



Data string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



type BetaToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaServerToolUseBlock struct { Type: "server\_tool\_use"; ID; Input; /\* 2 more \*/ }



type BetaWebSearchToolResultBlock struct { Type: "web\_search\_tool\_result"; Content; ToolUseID; Caller }



type BetaWebFetchToolResultBlock struct { Type: "web\_fetch\_tool\_result"; Content; ToolUseID; Caller }



type BetaAdvisorToolResultBlock struct { Type: "advisor\_tool\_result"; Content; ToolUseID }⁠



type BetaCodeExecutionToolResultBlock struct { Type: "code\_execution\_tool\_result"; Content; ToolUseID }



Type CodeExecutionToolResult

defaultcode\_execution\_tool\_result



Content [BetaCodeExecutionToolResultBlockContentUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBashCodeExecutionToolResultBlock struct { Type: "bash\_code\_execution\_tool\_result"; Content; ToolUseID }



type BetaTextEditorCodeExecutionToolResultBlock struct { Type: "text\_editor\_code\_execution\_tool\_result"; Content; ToolUseID }



type BetaToolSearchToolResultBlock struct { Type: "tool\_search\_tool\_result"; Content; ToolUseID }



type BetaMCPToolUseBlock struct { Type: "mcp\_tool\_use"; ID; Input; /\* 2 more \*/ }⁠



Type MCPToolUse

defaultmcp\_tool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$

Input map[string]any

Name string

The name of the MCP tool

ServerName string

The name of the MCP server



type BetaMCPToolResultBlock struct { Type: "mcp\_tool\_result"; Content; IsError; ToolUseID }⁠



type BetaContainerUploadBlock struct { Type: "container\_upload"; FileID }

Response model for a file uploaded to the container.



Type ContainerUpload

defaultcontainer\_upload

FileID string



type BetaCompactionBlock struct { Type: "compaction"; Content; EncryptedContent; /\* 2 more \*/ }⁠

A compaction block returned when autocompact is triggered.

When content is None, it indicates the compaction failed to produce a valid
summary (e.g., malformed output from the model). Clients may round-trip
compaction blocks with null content; the server treats them as no-ops.



Type Compaction

defaultcompaction

Content string

Summary of compacted content, or null if compaction failed

EncryptedContent string⁠

Opaque metadata from prior compaction, to be round-tripped verbatim

Signature string Optional

Signature over the summary, to be sent back with the block verbatim



ToolChanges []BetaCompactionBlockToolChangeUnion Optional

The tool changes of the compacted range: the `tool_addition` and `tool_removal` blocks that take the request's `tools` to the tool set in effect at the end of the range, or `[]` when the range changed no tool. Absent when the server did not compute them. Send the block back unchanged.

One of the following:



type BetaResponseToolAdditionBlock struct { Type: "tool\_addition"; Tool }

An entry of a `compaction` block's `tool_changes`: a tool the
compacted range made available, as a reference to a `tools` entry or
MCP toolset, or as the tool definition in effect at the end of the
range, by value. Send it back unchanged.



type BetaResponseToolRemovalBlock struct { Type: "tool\_removal"; Tool }

An entry of a `compaction` block's `tool_changes`: a tool of the
request's `tools` (or an MCP tool or toolset) that the compacted range
withdrew. Send it back unchanged.



type BetaFallbackBlock struct { Type: "fallback"; From; To; Trigger }⁠

Marks the point in `content` where one model's output gives way to the next.

One block appears per hop where a preceding model actually ran this turn and
declined. A turn where no preceding model ran and declined has no such
boundary and carries no block — the signal for whether a fallback model
served the response is the presence of a `fallback_message` entry in
`usage.iterations`, not this block.

The block is treated like a server-tool content block for streaming: it
arrives via the standard `content_block_start` / `content_block_stop`
pair and carries no deltas.



type BetaMCPToolListingBlock struct { Type: "mcp\_tool\_listing"; MCPServerName; Tools }⁠

The tool listing the server fetched from an MCP server while producing
this response. Send the assistant message back unchanged, this block
included, so later requests use this listing instead of asking the MCP
server again.



Type MCPToolListing

defaultmcp\_tool\_listing

MCPServerName string



Tools [][BetaMCPTool](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

InputSchema map[string]any

Name string

Description string Optional



ContextManagement [BetaContextManagementResponse](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)⁠

Context management response.

Information about context management strategies applied during the request.



AppliedEdits []BetaContextManagementResponseAppliedEditUnion

List of context management edits that were applied.

One of the following:



type BetaClearToolUses20250919EditResponse struct { Type: "clear\_tool\_uses\_20250919"; ClearedInputTokens; ClearedToolUses }



Type ClearToolUses20250919

The type of context management edit applied.

defaultclear\_tool\_uses\_20250919



ClearedInputTokens int64

Number of input tokens cleared by this edit.

minimum0



ClearedToolUses int64

Number of tool uses that were cleared.

minimum0



type BetaClearThinking20251015EditResponse struct { Type: "clear\_thinking\_20251015"; ClearedInputTokens; ClearedThinkingTurns }⁠



Type ClearThinking20251015

The type of context management edit applied.

defaultclear\_thinking\_20251015



ClearedInputTokens int64

Number of input tokens cleared by this edit.

minimum0



ClearedThinkingTurns int64

Number of thinking turns that were cleared.

minimum0



Diagnostics [BetaDiagnostics](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Request-level diagnostics. `null` when the request did not supply `diagnostics`, or when it did and no prompt-cache divergence was detected.



CacheMissReason [BetaCacheMissReasonUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



Role Assistant

Conversational role of the generated message.

This will always be `"assistant"`.

defaultassistant



StopDetails [BetaRefusalStopDetails](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.



StopReason [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

The reason that we stopped.

This may be one the following values:

- `"end_turn"`: the model reached a natural stopping point
- `"max_tokens"`: we exceeded the requested `max_tokens` or the model's maximum
- `"stop_sequence"`: one of your provided custom `stop_sequences` was generated
- `"tool_use"`: the model invoked one or more tools
- `"pause_turn"`: we paused a long-running turn. You may provide the response back as-is in a subsequent request to let the model continue.
- `"refusal"`: when streaming classifiers intervene to handle potential policy violations
- `"model_context_window_exceeded"`: we exceeded the model's context window

In non-streaming mode this value is always non-null. In streaming mode, it is null in the `message_start` event and non-null otherwise.

One of the following:

const BetaStopReasonEndTurn [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "end\_turn"

const BetaStopReasonMaxTokens [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "max\_tokens"

const BetaStopReasonStopSequence [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "stop\_sequence"

const BetaStopReasonToolUse [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "tool\_use"

const BetaStopReasonPauseTurn [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "pause\_turn"

const BetaStopReasonCompaction [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "compaction"

const BetaStopReasonRefusal [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "refusal"

const BetaStopReasonModelContextWindowExceeded [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "model\_context\_window\_exceeded"



StopSequence string

Which custom stop sequence was generated, if any.

This value will be a non-null string if one of your custom stop sequences was generated.



Usage [BetaUsage](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



InputTransformations [][BetaInputTransformationUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Changes the API made to the request's input before showing it to the model,
and blocks that failed a binding check but were left unchanged: one entry per
block, in request order. Two entry types today. `thinking_dropped` — a
`thinking`, `redacted_thinking` or `connector_text` block from the request's
`messages` that was removed from the prompt instead of being shown to the
model because it failed a binding check. `thinking_mismatch_allowed` — a
`thinking` or `redacted_thinking` block that failed the conversation check
(the conversation before it differs from the one it was created in, or it
carries no record of one on a model that requires it) and was shown to the
model all the same, because that check is not enforced for this request.
More entry types may be added over time; ignore types you do not recognize.

Requires `anthropic-beta: thinking-binding-controls-2026-08-01`. Present on
every such response from a model that supports extended thinking, as `[]`
when there is no entry to report; without the beta, blocks are removed or
left in place all the same but nothing is reported. Removed blocks contribute
nothing to `usage.input_tokens`; blocks left in place count as sent. When
streaming, the array is final in `message_start`; the final `message_delta`
event carries it only when a server-side model fallback happened mid-stream,
in which case it holds the serving model's entries and replaces the one in
`message_start`.

One of the following:



type BetaThinkingDroppedInputTransformation struct { Type: "thinking\_dropped"; Path; Reason }



Type ThinkingDropped

Always `thinking_dropped` for this entry type.

defaultthinking\_dropped

Path string

Where the removed block was in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



Reason BetaThinkingDroppedInputTransformationReason

Which binding check removed the block: `model_binding_mismatch` — it was
created by a model whose reasoning the requested model may not read;
`prefix_binding_mismatch` — the conversation before it differs from the
conversation it was created in (the rest of that turn's consecutive thinking
blocks are removed with it, each with this reason);
`organization_binding_mismatch` — it was created under a different
organization (an Anthropic organization, AWS account or Google Cloud project)
and this organization is not one of its additional organizations;
`end_user_binding_mismatch` — it was created for a different end user, or
was removed by the consumer-organization binding. A block that would fail
several checks reports one reason, in this order of precedence:
`organization_binding_mismatch`, `end_user_binding_mismatch`,
`model_binding_mismatch`, `prefix_binding_mismatch`.

One of the following:

const BetaThinkingDroppedInputTransformationReasonModelBindingMismatch BetaThinkingDroppedInputTransformationReason = "model\_binding\_mismatch"

const BetaThinkingDroppedInputTransformationReasonPrefixBindingMismatch BetaThinkingDroppedInputTransformationReason = "prefix\_binding\_mismatch"

const BetaThinkingDroppedInputTransformationReasonOrganizationBindingMismatch BetaThinkingDroppedInputTransformationReason = "organization\_binding\_mismatch"

const BetaThinkingDroppedInputTransformationReasonEndUserBindingMismatch BetaThinkingDroppedInputTransformationReason = "end\_user\_binding\_mismatch"



type BetaThinkingMismatchAllowedInputTransformation struct { Type: "thinking\_mismatch\_allowed"; Path; Reason }



Type ThinkingMismatchAllowed

Always `thinking_mismatch_allowed` for this entry type.

defaultthinking\_mismatch\_allowed

Path string

Where the block is in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



Reason BetaThinkingMismatchAllowedInputTransformationReason

Which binding check the block failed; the block was shown to the model all
the same. Always `prefix_binding_mismatch` today — the conversation before
the block differs from the conversation it was created in, or the block
carries no record of one on a model that requires it. Were the check
enforced for this request, the block would have been removed or the request
rejected (`thinking.block_binding.prefix_mismatch_behavior`). A removal also
takes the rest of that turn's consecutive thinking blocks, whereas here each
block is checked on its own, so `thinking_mismatch_allowed` entries are a
lower bound on what enforcement would remove.

One of the following:

const BetaThinkingMismatchAllowedInputTransformationReasonModelBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "model\_binding\_mismatch"

const BetaThinkingMismatchAllowedInputTransformationReasonPrefixBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "prefix\_binding\_mismatch"

const BetaThinkingMismatchAllowedInputTransformationReasonOrganizationBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "organization\_binding\_mismatch"

const BetaThinkingMismatchAllowedInputTransformationReasonEndUserBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "end\_user\_binding\_mismatch"



type BetaMessageDeltaUsage struct { CacheCreationInputTokens; CacheReadInputTokens; FallbackCredit; /\* 5 more \*/ }



CacheCreationInputTokens int64

The cumulative number of input tokens used to create the cache entry.

minimum0



CacheReadInputTokens int64

The cumulative number of input tokens read from the cache.

minimum0



FallbackCredit [BetaFallbackCreditUsage](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)⁠

Outcome of the `fallback_credit_token` presented on this request.

Present on every response to a non-batch request that carried a
`fallback_credit_token`, in either redemption mode; absent otherwise (batch
items accept and ignore the token and carry no outcome object).



Status BetaFallbackCreditUsageStatusUnion

Whether the fallback-credit reprice was applied to this response's billing.

A union discriminated on `type`. `redeemed`: the retry is billed as if
the conversation had been on the retry model all along — including when the
resulting shift is zero because there was nothing to move. `not_applied`:
no reprice was applied; the arm's `reason` says why.

One of the following:



type BetaFallbackCreditRedeemed struct { Type: "redeemed" }

The reprice was applied: the retry is billed as if the conversation
had been on the retry model all along.



Type Redeemed

defaultredeemed



type BetaFallbackCreditNotApplied struct { Type: "not\_applied"; Reason; RemoveToRedeem }

No reprice was applied; `reason` says why.



InputTokens int64

The cumulative number of input tokens which were used.

minimum0



Iterations [BetaIterationsUsage](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)⁠

Per-iteration token usage breakdown.

Each entry represents one sampling iteration, with its own input/output token counts and cache statistics, discriminated by `type`. For `message` entries (model sampling iterations, such as the turns of a server-side tool use loop), this allows you to:

- Calculate the context window size from the last `message` entry
- Understand token accumulation across server-side tool use loops

A `compaction` entry reports the token usage of the compaction operation itself — the server-side request that summarizes the context being closed — NOT the size of the context that was compacted away, and its token counts can be much smaller than that closed context (for example, a compaction that closes a ~200k-token context can report only a few thousand tokens). Do not derive the context window size from a `compaction` entry, even when it is the last entry. A `compaction` entry's tokens are not included in the top-level `usage` fields. When an input-token trigger is in effect (the default — 150,000 tokens unless configured otherwise), each `compaction` entry closes a context that had reached at least that threshold, though the context can exceed it by the final iteration's output and tool results.

One of the following:

OutputTokens int64

The cumulative number of output tokens which were used.



OutputTokensDetails [BetaOutputTokensDetails](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Breakdown of output tokens by category.

`output_tokens` remains the inclusive, authoritative total used for billing.
This object provides a read-only decomposition for observability — for example,
how many of the billed output tokens were spent on internal reasoning that may
have been summarized before being returned to you.



ThinkingTokens int64

Number of output tokens the model generated as internal reasoning, including
the thinking-block delimiter tokens.

Reflects the raw reasoning the model produced, not the (possibly shorter)
summarized thinking text returned in the response body. Computed by
re-tokenizing the raw reasoning text, so it may differ from the model's exact
generation count by a small number of tokens. Always ≤ `output_tokens`;
`output_tokens - thinking_tokens` approximates the non-reasoning output.

default0

minimum0



ServerToolUse [BetaServerToolUsage](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

The number of server tool requests.



WebFetchRequests int64

The number of web fetch tool requests.

default0

minimum0



WebSearchRequests int64

The number of web search tool requests.

default0

minimum0



type BetaMessageIterationUsage struct { Type: "message"; CacheCreation; CacheCreationInputTokens; /\* 4 more \*/ }

Token usage for a sampling iteration.



Type Message

Usage for a sampling iteration

defaultmessage



CacheCreation [BetaCacheCreation](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Breakdown of cached tokens by TTL



Ephemeral1hInputTokens int64

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



Ephemeral5mInputTokens int64

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0



CacheCreationInputTokens int64

The number of input tokens used to create the cache entry.

default0

minimum0



CacheReadInputTokens int64

The number of input tokens read from the cache.

default0

minimum0



InputTokens int64

The number of input tokens which were used.

minimum0



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

const ModelClaudeHaiku5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-5-5"

Fastest model for high-volume, real-time tasks

const ModelClaudeSonnet5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5-5"

Efficient model for coding and agents

const ModelClaudeFable5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5-1"

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

const ModelClaudeOpus5\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5-5"

Powerful intelligence for coding, knowledge work, and long-running agents

const ModelClaudeMythos5\_1 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5-1"

Our most capable model for cybersecurity and biology research, available through trusted access programs

const ModelClaudeSonnet5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-5"

Efficient model for coding and agents

const ModelClaudeFable5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-fable-5"

Next generation of intelligence for the hardest knowledge work and coding problems

const ModelClaudeMythos5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-5"

Most capable model for cybersecurity and biology research

const ModelClaudeOpus5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_8 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-8"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_7 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-7"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-6"

Powerful intelligence for long-running agents and coding

const ModelClaudeSonnet4\_6 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-6"

Best combination of speed and intelligence

const ModelClaudeHaiku4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5"

const ModelClaudeHaiku4\_5\_20251001 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-haiku-4-5-20251001"

const ModelClaudeOpus4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5"

Powerful intelligence for long-running agents and coding

const ModelClaudeOpus4\_5\_20251101 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-opus-4-5-20251101"

Powerful intelligence for long-running agents and coding



const ModelClaudeMythosPreview [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-mythos-preview"⁠Deprecated

New class of intelligence, strongest in coding and cybersecurity

Will reach end-of-life on June 30, 2026. Please migrate to claude-mythos-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



const ModelClaudeSonnet4\_5\_20250929 [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01) = "claude-sonnet-4-5-20250929"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



OutputTokens int64

The number of output tokens which were used.

minimum0



type BetaMessageParam struct { Content; Role; ClearAt; OutputConfig }



Content [][BetaContentBlockParamUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



[][BetaContentBlockParamUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



type BetaTextBlockParam struct { Type: "text"; Text; CacheControl; Citations }



type BetaImageBlockParam struct { Type: "image"; Source; CacheControl; Transformations }



type BetaRequestDocumentBlockParam struct { Type: "document"; Source; CacheControl; /\* 3 more \*/ }



type BetaSearchResultBlockParam struct { Type: "search\_result"; Content; Source; /\* 3 more \*/ }



type BetaThinkingBlockParam struct { Type: "thinking"; Signature; Thinking }

Type Thinking



Signature string

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

Thinking string

The `thinking` text of this block as returned by the API.



type BetaRedactedThinkingBlockParam struct { Type: "redacted\_thinking"; Data }

Type RedactedThinking

Data string

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



type BetaToolUseBlockParam struct { Type: "tool\_use"; ID; Input; /\* 4 more \*/ }



type BetaToolResultBlockParam struct { Type: "tool\_result"; ToolUseID; CacheControl; /\* 3 more \*/ }



type BetaServerToolUseBlockParam struct { Type: "server\_tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaWebSearchToolResultBlockParam struct { Type: "web\_search\_tool\_result"; Content; ToolUseID; /\* 2 more \*/ }



type BetaWebFetchToolResultBlockParam struct { Type: "web\_fetch\_tool\_result"; Content; ToolUseID; /\* 2 more \*/ }



type BetaAdvisorToolResultBlockParam struct { Type: "advisor\_tool\_result"; Content; ToolUseID; CacheControl }⁠



type BetaCodeExecutionToolResultBlockParam struct { Type: "code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }

Type CodeExecutionToolResult



Content [BetaCodeExecutionToolResultBlockParamContentUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaBashCodeExecutionToolResultBlockParam struct { Type: "bash\_code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }



type BetaTextEditorCodeExecutionToolResultBlockParam struct { Type: "text\_editor\_code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }



type BetaToolSearchToolResultBlockParam struct { Type: "tool\_search\_tool\_result"; Content; ToolUseID; CacheControl }



type BetaMCPToolUseBlockParam struct { Type: "mcp\_tool\_use"; ID; Input; /\* 3 more \*/ }⁠

Type MCPToolUse



ID string

pattern^[a-zA-Z0-9\_-]+$

Input map[string]any

Name string

ServerName string

The name of the MCP server



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaRequestMCPToolResultBlockParam struct { Type: "mcp\_tool\_result"; ToolUseID; CacheControl; /\* 2 more \*/ }⁠



type BetaContainerUploadBlockParam struct { Type: "container\_upload"; FileID; CacheControl }

A content block that represents a file to be uploaded to the container
Files uploaded via this block will be available in the container's input directory.

Type ContainerUpload

FileID string



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaCompactionBlockParam struct { Type: "compaction"; CacheControl; Content; /\* 3 more \*/ }⁠

A compaction block containing summary of previous context.

Users should round-trip these blocks from responses to subsequent requests
to maintain context across compaction boundaries.

When content is None, the block represents a failed compaction. The server
treats these as no-ops. Empty string content is not allowed.



type BetaRequestToolAdditionBlockParam struct { Type: "tool\_addition"; Tool; CacheControl }⁠

Mid-conversation directive to make a tool available.

`tool` is a reference to a tool (or MCP toolset) declared in the
request's `tools`. Under the `inline-tools-2026-09-15` beta it may
instead be a reference to a tool defined earlier in `messages`, or a
`tool_definition` object that carries an inline tool definition in
`definition` (the same object a `tools` entry holds). An `mcp_toolset`
definition also requires the `mcp-client-2026-09-15` beta. The tool is
offered to the model from this point in the conversation onward.



type BetaRequestToolRemovalBlockParam struct { Type: "tool\_removal"; Tool; CacheControl }⁠

Mid-conversation directive to withdraw a tool.

`tool` references a tool (or MCP toolset) by name: one declared in the
request's `tools` or defined earlier in `messages`. It is no longer
offered to the model from this point in the conversation onward.



type BetaMCPToolListingBlockParam struct { Type: "mcp\_tool\_listing"; MCPServerName; Tools }⁠

The tool listing an MCP server returned while an earlier response was
produced, as that response carried it. Send the assistant message back
unchanged, this block included, and the server uses this listing for the
matching `mcp_toolset` instead of asking the MCP server again.

Type MCPToolListing



MCPServerName string

The name of the MCP server this listing came from, as `mcp_servers` declares it.

minLength1

maxLength255



Tools [][BetaMCPToolParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

The server's tools, exactly as the response listed them.

InputSchema map[string]any

The tool's input schema as the MCP server lists it, verbatim.



Name string

The tool's name as the MCP server lists it (not prefixed with the server name).

minLength1

Description string Optional

The tool's description as the MCP server lists it.



type BetaFallbackBlockParam struct { Type: "fallback"; From; To; Trigger }⁠

A `fallback` block echoed back from a prior response.

Accepted in `messages[].content` and not rendered into the prompt; not
validated against the request's `fallbacks` chain or top-level `model`.

Echo the assistant turn back verbatim, including this block in its
original position. The block marks the boundary between content produced
before and after a fallback hop, and the server relies on that boundary
to validate the turn: when thinking runs flank the boundary, omitting
the block merges them into one span the server cannot validate (the
request is rejected), and moving it into the middle of a single run is
likewise rejected; between non-thinking blocks the block's placement has
no validation effect.

Type Fallback



From [BetaFallbackInfoParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Identifies one hop of a fallback transition.



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



To [BetaFallbackInfoParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Identifies one hop of a fallback transition.



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

Trigger any Optional

The response block's `trigger`, echoed verbatim. Accepted and ignored by the server; any object or `null` is allowed.



Role BetaMessageParamRole

One of the following:

const BetaMessageParamRoleUser BetaMessageParamRole = "user"

const BetaMessageParamRoleAssistant BetaMessageParamRole = "assistant"

const BetaMessageParamRoleSystem BetaMessageParamRole = "system"



ClearAt BetaMessageParamClearAt Optional

How long this system message's text stays in front of the model. `"never"` (the default) renders it on every request that includes it. `"next_user_message"` renders it only for the user turn it follows: once a later `role: "user"` message exists in `messages` the message stays in the array (send it unchanged) but is no longer shown to the model. Only permitted on `role: "system"` messages.

One of the following:

const BetaMessageParamClearAtNextUserMessage BetaMessageParamClearAt = "next\_user\_message"

const BetaMessageParamClearAtNever BetaMessageParamClearAt = "never"



OutputConfig [BetaSystemMessageOutputConfigParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Per-message output configuration on a role:"system" input message.

Fields here apply per-turn; `format` remains top-level only. An
empty `{}` is accepted on a message that carries content; a message
with neither content nor output\_config fields is rejected.



Effort BetaSystemMessageOutputConfigEffort Optional

How much effort the model should put into its response. Higher effort levels may result in more thorough analysis but take longer.

Valid values are `low`, `medium`, `high`, `xhigh`, or `max`.

One of the following:

const BetaSystemMessageOutputConfigEffortLow BetaSystemMessageOutputConfigEffort = "low"

const BetaSystemMessageOutputConfigEffortMedium BetaSystemMessageOutputConfigEffort = "medium"

const BetaSystemMessageOutputConfigEffortHigh BetaSystemMessageOutputConfigEffort = "high"

const BetaSystemMessageOutputConfigEffortXhigh BetaSystemMessageOutputConfigEffort = "xhigh"

const BetaSystemMessageOutputConfigEffortMax BetaSystemMessageOutputConfigEffort = "max"



type BetaMessageTokensCount struct { ContextManagement; InputTokens }



ContextManagement [BetaCountTokensContextManagementResponse](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)⁠

Information about context management applied to the message.

OriginalInputTokens int64

The original token count before context management was applied

InputTokens int64

The total number of tokens across the provided list of messages, system prompt, and tools.



type BetaMetadataParam struct { UserID }



UserID string Optional

An external identifier for the user who is associated with the request.

This should be a uuid, hash value, or other opaque identifier. Anthropic may use this id to help detect abuse. Do not include any identifying information such as name, email address, or phone number.

maxLength512



type BetaOutputConfigParam struct { Effort; Format; TaskBudget }



Effort BetaOutputConfigEffort Optional

How much effort the model should put into its response. Higher effort levels may result in more thorough analysis but take longer.

Valid values are `low`, `medium`, `high`, `xhigh`, or `max`.

One of the following:

const BetaOutputConfigEffortLow BetaOutputConfigEffort = "low"

const BetaOutputConfigEffortMedium BetaOutputConfigEffort = "medium"

const BetaOutputConfigEffortHigh BetaOutputConfigEffort = "high"

const BetaOutputConfigEffortXhigh BetaOutputConfigEffort = "xhigh"

const BetaOutputConfigEffortMax BetaOutputConfigEffort = "max"



Format [BetaJSONOutputFormatParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

A schema to specify Claude's output format in responses. See [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)

Type JSONSchema

Schema map[string]any

The JSON schema of the format



TaskBudget [BetaTokenTaskBudgetParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Configuration for token budget tracking across contexts.

Type Tokens

The budget type. Currently only 'tokens' is supported.



Total int64

Total token budget across all contexts in the session.

minimum1024



Remaining int64 Optional

Remaining tokens in the budget. Use this to track usage across contexts when implementing compaction client-side. Defaults to total if not provided.

minimum0



type BetaOutputTokensDetails struct { ThinkingTokens }



ThinkingTokens int64

Number of output tokens the model generated as internal reasoning, including
the thinking-block delimiter tokens.

Reflects the raw reasoning the model produced, not the (possibly shorter)
summarized thinking text returned in the response body. Computed by
re-tokenizing the raw reasoning text, so it may differ from the model's exact
generation count by a small number of tokens. Always ≤ `output_tokens`;
`output_tokens - thinking_tokens` approximates the non-reasoning output.

default0

minimum0



type BetaPlainTextSource struct { Type: "text"; Data; MediaType }

Type Text

Data string

MediaType TextPlain



type BetaRawContentBlockDeltaUnion interface{…}

One of the following:



type BetaTextDelta struct { Type: "text\_delta"; Text }



Type TextDelta

defaulttext\_delta

Text string



type BetaInputJSONDelta struct { Type: "input\_json\_delta"; PartialJSON }



Type InputJSONDelta

defaultinput\_json\_delta

PartialJSON string



type BetaCitationsDelta struct { Type: "citations\_delta"; Citation }



type BetaThinkingDelta struct { Type: "thinking\_delta"; EstimatedTokens; Thinking }



Type ThinkingDelta

defaultthinking\_delta

EstimatedTokens int64⁠

Per-frame increment of a coarse, running estimate of the tokens this thinking block has produced so far. Present whenever the `thinking-token-count-2026-05-13` beta is set; `null` unless `thinking.display` resolves to `"omitted"` and a count is due this frame. Sum the increments across `thinking_delta` frames on this block for a progress indicator. Each increment is a non-negative multiple of a fixed quantum and the cadence is rate-limited, so this is a deliberately lossy display hint, not a billable count; `usage.output_tokens` remains authoritative.

Thinking string

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



type BetaSignatureDelta struct { Type: "signature\_delta"; Signature }



Type SignatureDelta

defaultsignature\_delta

Signature string

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.



type BetaCompactionContentBlockDelta struct { Type: "compaction\_delta"; Content; EncryptedContent }⁠



Type CompactionDelta

defaultcompaction\_delta

Content string

EncryptedContent string⁠

Opaque metadata from prior compaction, to be round-tripped verbatim



type BetaRawContentBlockDeltaEvent struct { Type: "content\_block\_delta"; Delta; Index }



Type ContentBlockDelta

defaultcontent\_block\_delta



Delta [BetaRawContentBlockDeltaUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



type BetaTextDelta struct { Type: "text\_delta"; Text }



Type TextDelta

defaulttext\_delta

Text string



type BetaInputJSONDelta struct { Type: "input\_json\_delta"; PartialJSON }



Type InputJSONDelta

defaultinput\_json\_delta

PartialJSON string



type BetaCitationsDelta struct { Type: "citations\_delta"; Citation }



type BetaThinkingDelta struct { Type: "thinking\_delta"; EstimatedTokens; Thinking }



Type ThinkingDelta

defaultthinking\_delta

EstimatedTokens int64⁠

Per-frame increment of a coarse, running estimate of the tokens this thinking block has produced so far. Present whenever the `thinking-token-count-2026-05-13` beta is set; `null` unless `thinking.display` resolves to `"omitted"` and a count is due this frame. Sum the increments across `thinking_delta` frames on this block for a progress indicator. Each increment is a non-negative multiple of a fixed quantum and the cadence is rate-limited, so this is a deliberately lossy display hint, not a billable count; `usage.output_tokens` remains authoritative.

Thinking string

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



type BetaSignatureDelta struct { Type: "signature\_delta"; Signature }



Type SignatureDelta

defaultsignature\_delta

Signature string

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.



type BetaCompactionContentBlockDelta struct { Type: "compaction\_delta"; Content; EncryptedContent }⁠



Type CompactionDelta

defaultcompaction\_delta

Content string

EncryptedContent string⁠

Opaque metadata from prior compaction, to be round-tripped verbatim

Index int64



type BetaRawContentBlockStartEvent struct { Type: "content\_block\_start"; ContentBlock; Index }



Type ContentBlockStart

defaultcontent\_block\_start



ContentBlock BetaRawContentBlockStartEventContentBlockUnion

One of the following:



type BetaTextBlock struct { Type: "text"; Citations; Text }



type BetaThinkingBlock struct { Type: "thinking"; Signature; Thinking }



Type Thinking

defaultthinking



Signature string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

Thinking string

The text of Claude's thinking process for this block.



type BetaRedactedThinkingBlock struct { Type: "redacted\_thinking"; Data }



Type RedactedThinking

defaultredacted\_thinking



Data string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



type BetaToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaServerToolUseBlock struct { Type: "server\_tool\_use"; ID; Input; /\* 2 more \*/ }



type BetaWebSearchToolResultBlock struct { Type: "web\_search\_tool\_result"; Content; ToolUseID; Caller }



type BetaWebFetchToolResultBlock struct { Type: "web\_fetch\_tool\_result"; Content; ToolUseID; Caller }



type BetaAdvisorToolResultBlock struct { Type: "advisor\_tool\_result"; Content; ToolUseID }⁠



type BetaCodeExecutionToolResultBlock struct { Type: "code\_execution\_tool\_result"; Content; ToolUseID }



Type CodeExecutionToolResult

defaultcode\_execution\_tool\_result



Content [BetaCodeExecutionToolResultBlockContentUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBashCodeExecutionToolResultBlock struct { Type: "bash\_code\_execution\_tool\_result"; Content; ToolUseID }



type BetaTextEditorCodeExecutionToolResultBlock struct { Type: "text\_editor\_code\_execution\_tool\_result"; Content; ToolUseID }



type BetaToolSearchToolResultBlock struct { Type: "tool\_search\_tool\_result"; Content; ToolUseID }



type BetaMCPToolUseBlock struct { Type: "mcp\_tool\_use"; ID; Input; /\* 2 more \*/ }⁠



Type MCPToolUse

defaultmcp\_tool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$

Input map[string]any

Name string

The name of the MCP tool

ServerName string

The name of the MCP server



type BetaMCPToolResultBlock struct { Type: "mcp\_tool\_result"; Content; IsError; ToolUseID }⁠



type BetaContainerUploadBlock struct { Type: "container\_upload"; FileID }

Response model for a file uploaded to the container.



Type ContainerUpload

defaultcontainer\_upload

FileID string



type BetaCompactionBlock struct { Type: "compaction"; Content; EncryptedContent; /\* 2 more \*/ }⁠

A compaction block returned when autocompact is triggered.

When content is None, it indicates the compaction failed to produce a valid
summary (e.g., malformed output from the model). Clients may round-trip
compaction blocks with null content; the server treats them as no-ops.



Type Compaction

defaultcompaction

Content string

Summary of compacted content, or null if compaction failed

EncryptedContent string⁠

Opaque metadata from prior compaction, to be round-tripped verbatim

Signature string Optional

Signature over the summary, to be sent back with the block verbatim



ToolChanges []BetaCompactionBlockToolChangeUnion Optional

The tool changes of the compacted range: the `tool_addition` and `tool_removal` blocks that take the request's `tools` to the tool set in effect at the end of the range, or `[]` when the range changed no tool. Absent when the server did not compute them. Send the block back unchanged.

One of the following:



type BetaResponseToolAdditionBlock struct { Type: "tool\_addition"; Tool }

An entry of a `compaction` block's `tool_changes`: a tool the
compacted range made available, as a reference to a `tools` entry or
MCP toolset, or as the tool definition in effect at the end of the
range, by value. Send it back unchanged.



type BetaResponseToolRemovalBlock struct { Type: "tool\_removal"; Tool }

An entry of a `compaction` block's `tool_changes`: a tool of the
request's `tools` (or an MCP tool or toolset) that the compacted range
withdrew. Send it back unchanged.



type BetaFallbackBlock struct { Type: "fallback"; From; To; Trigger }⁠

Marks the point in `content` where one model's output gives way to the next.

One block appears per hop where a preceding model actually ran this turn and
declined. A turn where no preceding model ran and declined has no such
boundary and carries no block — the signal for whether a fallback model
served the response is the presence of a `fallback_message` entry in
`usage.iterations`, not this block.

The block is treated like a server-tool content block for streaming: it
arrives via the standard `content_block_start` / `content_block_stop`
pair and carries no deltas.



type BetaMCPToolListingBlock struct { Type: "mcp\_tool\_listing"; MCPServerName; Tools }⁠

The tool listing the server fetched from an MCP server while producing
this response. Send the assistant message back unchanged, this block
included, so later requests use this listing instead of asking the MCP
server again.



Type MCPToolListing

defaultmcp\_tool\_listing

MCPServerName string



Tools [][BetaMCPTool](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

InputSchema map[string]any

Name string

Description string Optional

Index int64



type BetaRawContentBlockStopEvent struct { Type: "content\_block\_stop"; Index }



Type ContentBlockStop

defaultcontent\_block\_stop

Index int64



type BetaRawMessageDeltaEvent struct { Type: "message\_delta"; ContextManagement; Delta; /\* 2 more \*/ }



Type MessageDelta

defaultmessage\_delta



ContextManagement [BetaContextManagementResponse](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)⁠

Information about context management strategies applied during the request



AppliedEdits []BetaContextManagementResponseAppliedEditUnion

List of context management edits that were applied.

One of the following:



type BetaClearToolUses20250919EditResponse struct { Type: "clear\_tool\_uses\_20250919"; ClearedInputTokens; ClearedToolUses }



Type ClearToolUses20250919

The type of context management edit applied.

defaultclear\_tool\_uses\_20250919



ClearedInputTokens int64

Number of input tokens cleared by this edit.

minimum0



ClearedToolUses int64

Number of tool uses that were cleared.

minimum0



type BetaClearThinking20251015EditResponse struct { Type: "clear\_thinking\_20251015"; ClearedInputTokens; ClearedThinkingTurns }⁠



Type ClearThinking20251015

The type of context management edit applied.

defaultclear\_thinking\_20251015



ClearedInputTokens int64

Number of input tokens cleared by this edit.

minimum0



ClearedThinkingTurns int64

Number of thinking turns that were cleared.

minimum0



Delta BetaRawMessageDeltaEventDelta



Container [BetaContainer](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

ID string

Identifier for the container used in this request



ExpiresAt Time

The time at which the container will expire.

formatdate-time



Skills [][BetaContainerSkill](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Skills loaded in the container



Type BetaContainerSkillType

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

const BetaContainerSkillTypeAnthropic BetaContainerSkillType = "anthropic"

const BetaContainerSkillTypeCustom BetaContainerSkillType = "custom"



SkillID string

Skill ID

minLength1

maxLength64



Version string

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



StopDetails [BetaRefusalStopDetails](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.



StopReason [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:

const BetaStopReasonEndTurn [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "end\_turn"

const BetaStopReasonMaxTokens [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "max\_tokens"

const BetaStopReasonStopSequence [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "stop\_sequence"

const BetaStopReasonToolUse [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "tool\_use"

const BetaStopReasonPauseTurn [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "pause\_turn"

const BetaStopReasonCompaction [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "compaction"

const BetaStopReasonRefusal [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "refusal"

const BetaStopReasonModelContextWindowExceeded [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "model\_context\_window\_exceeded"

StopSequence string



Usage [BetaMessageDeltaUsage](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



InputTransformations [][BetaInputTransformationUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Changes the API made to the request's input before showing it to the model,
and blocks that failed a binding check but were left unchanged: one entry per
block, in request order. Two entry types today. `thinking_dropped` — a
`thinking`, `redacted_thinking` or `connector_text` block from the request's
`messages` that was removed from the prompt instead of being shown to the
model because it failed a binding check. `thinking_mismatch_allowed` — a
`thinking` or `redacted_thinking` block that failed the conversation check
(the conversation before it differs from the one it was created in, or it
carries no record of one on a model that requires it) and was shown to the
model all the same, because that check is not enforced for this request.
More entry types may be added over time; ignore types you do not recognize.

Requires `anthropic-beta: thinking-binding-controls-2026-08-01`. Present on
every such response from a model that supports extended thinking, as `[]`
when there is no entry to report; without the beta, blocks are removed or
left in place all the same but nothing is reported. Removed blocks contribute
nothing to `usage.input_tokens`; blocks left in place count as sent. When
streaming, the array is final in `message_start`; the final `message_delta`
event carries it only when a server-side model fallback happened mid-stream,
in which case it holds the serving model's entries and replaces the one in
`message_start`.

One of the following:



type BetaThinkingDroppedInputTransformation struct { Type: "thinking\_dropped"; Path; Reason }



Type ThinkingDropped

Always `thinking_dropped` for this entry type.

defaultthinking\_dropped

Path string

Where the removed block was in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



Reason BetaThinkingDroppedInputTransformationReason

Which binding check removed the block: `model_binding_mismatch` — it was
created by a model whose reasoning the requested model may not read;
`prefix_binding_mismatch` — the conversation before it differs from the
conversation it was created in (the rest of that turn's consecutive thinking
blocks are removed with it, each with this reason);
`organization_binding_mismatch` — it was created under a different
organization (an Anthropic organization, AWS account or Google Cloud project)
and this organization is not one of its additional organizations;
`end_user_binding_mismatch` — it was created for a different end user, or
was removed by the consumer-organization binding. A block that would fail
several checks reports one reason, in this order of precedence:
`organization_binding_mismatch`, `end_user_binding_mismatch`,
`model_binding_mismatch`, `prefix_binding_mismatch`.

One of the following:

const BetaThinkingDroppedInputTransformationReasonModelBindingMismatch BetaThinkingDroppedInputTransformationReason = "model\_binding\_mismatch"

const BetaThinkingDroppedInputTransformationReasonPrefixBindingMismatch BetaThinkingDroppedInputTransformationReason = "prefix\_binding\_mismatch"

const BetaThinkingDroppedInputTransformationReasonOrganizationBindingMismatch BetaThinkingDroppedInputTransformationReason = "organization\_binding\_mismatch"

const BetaThinkingDroppedInputTransformationReasonEndUserBindingMismatch BetaThinkingDroppedInputTransformationReason = "end\_user\_binding\_mismatch"



type BetaThinkingMismatchAllowedInputTransformation struct { Type: "thinking\_mismatch\_allowed"; Path; Reason }



Type ThinkingMismatchAllowed

Always `thinking_mismatch_allowed` for this entry type.

defaultthinking\_mismatch\_allowed

Path string

Where the block is in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



Reason BetaThinkingMismatchAllowedInputTransformationReason

Which binding check the block failed; the block was shown to the model all
the same. Always `prefix_binding_mismatch` today — the conversation before
the block differs from the conversation it was created in, or the block
carries no record of one on a model that requires it. Were the check
enforced for this request, the block would have been removed or the request
rejected (`thinking.block_binding.prefix_mismatch_behavior`). A removal also
takes the rest of that turn's consecutive thinking blocks, whereas here each
block is checked on its own, so `thinking_mismatch_allowed` entries are a
lower bound on what enforcement would remove.

One of the following:

const BetaThinkingMismatchAllowedInputTransformationReasonModelBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "model\_binding\_mismatch"

const BetaThinkingMismatchAllowedInputTransformationReasonPrefixBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "prefix\_binding\_mismatch"

const BetaThinkingMismatchAllowedInputTransformationReasonOrganizationBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "organization\_binding\_mismatch"

const BetaThinkingMismatchAllowedInputTransformationReasonEndUserBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "end\_user\_binding\_mismatch"



type BetaRawMessageStartEvent struct { Type: "message\_start"; Message }



Type MessageStart

defaultmessage\_start



Message [BetaMessage](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



Type Message

Object type.

For Messages, this is always `"message"`.

defaultmessage



ID string

Unique object identifier.

The format and length of IDs may change over time.



Container [BetaContainer](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Information about the container used in this request.

This will be non-null if a container tool (e.g. code execution) was used.

ID string

Identifier for the container used in this request



ExpiresAt Time

The time at which the container will expire.

formatdate-time



Skills [][BetaContainerSkill](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Skills loaded in the container



Type BetaContainerSkillType

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

const BetaContainerSkillTypeAnthropic BetaContainerSkillType = "anthropic"

const BetaContainerSkillTypeCustom BetaContainerSkillType = "custom"



SkillID string

Skill ID

minLength1

maxLength64



Version string

The resolved version: a skill version ID for custom skills.

minLength1

maxLength64



Content [][BetaContentBlockUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Content generated by the model.

This is an array of content blocks, each of which has a `type` that determines its shape.

Example:

```
[{"type": "text", "text": "Hi, I'm Claude."}]
```

If the request input `messages` ended with an `assistant` turn, then the response `content` will continue directly from that last turn. You can use this to constrain the model's output.

For example, if the input `messages` were:

```
[
  {"role": "user", "content": "What's the Greek name for Sun? (A) Sol (B) Helios (C) Sun"},
  {"role": "assistant", "content": "The best answer is ("}
]
```

Then the response `content` might be:

```
[{"type": "text", "text": "B)"}]
```

One of the following:



type BetaTextBlock struct { Type: "text"; Citations; Text }



type BetaThinkingBlock struct { Type: "thinking"; Signature; Thinking }



Type Thinking

defaultthinking



Signature string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

Thinking string

The text of Claude's thinking process for this block.



type BetaRedactedThinkingBlock struct { Type: "redacted\_thinking"; Data }



Type RedactedThinking

defaultredacted\_thinking



Data string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



type BetaToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaServerToolUseBlock struct { Type: "server\_tool\_use"; ID; Input; /\* 2 more \*/ }



type BetaWebSearchToolResultBlock struct { Type: "web\_search\_tool\_result"; Content; ToolUseID; Caller }



type BetaWebFetchToolResultBlock struct { Type: "web\_fetch\_tool\_result"; Content; ToolUseID; Caller }



type BetaAdvisorToolResultBlock struct { Type: "advisor\_tool\_result"; Content; ToolUseID }⁠



type BetaCodeExecutionToolResultBlock struct { Type: "code\_execution\_tool\_result"; Content; ToolUseID }



Type CodeExecutionToolResult

defaultcode\_execution\_tool\_result



Content [BetaCodeExecutionToolResultBlockContentUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaBashCodeExecutionToolResultBlock struct { Type: "bash\_code\_execution\_tool\_result"; Content; ToolUseID }



type BetaTextEditorCodeExecutionToolResultBlock struct { Type: "text\_editor\_code\_execution\_tool\_result"; Content; ToolUseID }



type BetaToolSearchToolResultBlock struct { Type: "tool\_search\_tool\_result"; Content; ToolUseID }



type BetaMCPToolUseBlock struct { Type: "mcp\_tool\_use"; ID; Input; /\* 2 more \*/ }⁠



Type MCPToolUse

defaultmcp\_tool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$

Input map[string]any

Name string

The name of the MCP tool

ServerName string

The name of the MCP server



type BetaMCPToolResultBlock struct { Type: "mcp\_tool\_result"; Content; IsError; ToolUseID }⁠



type BetaContainerUploadBlock struct { Type: "container\_upload"; FileID }

Response model for a file uploaded to the container.



Type ContainerUpload

defaultcontainer\_upload

FileID string



type BetaCompactionBlock struct { Type: "compaction"; Content; EncryptedContent; /\* 2 more \*/ }⁠

A compaction block returned when autocompact is triggered.

When content is None, it indicates the compaction failed to produce a valid
summary (e.g., malformed output from the model). Clients may round-trip
compaction blocks with null content; the server treats them as no-ops.



Type Compaction

defaultcompaction

Content string

Summary of compacted content, or null if compaction failed

EncryptedContent string⁠

Opaque metadata from prior compaction, to be round-tripped verbatim

Signature string Optional

Signature over the summary, to be sent back with the block verbatim



ToolChanges []BetaCompactionBlockToolChangeUnion Optional

The tool changes of the compacted range: the `tool_addition` and `tool_removal` blocks that take the request's `tools` to the tool set in effect at the end of the range, or `[]` when the range changed no tool. Absent when the server did not compute them. Send the block back unchanged.

One of the following:



type BetaResponseToolAdditionBlock struct { Type: "tool\_addition"; Tool }

An entry of a `compaction` block's `tool_changes`: a tool the
compacted range made available, as a reference to a `tools` entry or
MCP toolset, or as the tool definition in effect at the end of the
range, by value. Send it back unchanged.



type BetaResponseToolRemovalBlock struct { Type: "tool\_removal"; Tool }

An entry of a `compaction` block's `tool_changes`: a tool of the
request's `tools` (or an MCP tool or toolset) that the compacted range
withdrew. Send it back unchanged.



type BetaFallbackBlock struct { Type: "fallback"; From; To; Trigger }⁠

Marks the point in `content` where one model's output gives way to the next.

One block appears per hop where a preceding model actually ran this turn and
declined. A turn where no preceding model ran and declined has no such
boundary and carries no block — the signal for whether a fallback model
served the response is the presence of a `fallback_message` entry in
`usage.iterations`, not this block.

The block is treated like a server-tool content block for streaming: it
arrives via the standard `content_block_start` / `content_block_stop`
pair and carries no deltas.



type BetaMCPToolListingBlock struct { Type: "mcp\_tool\_listing"; MCPServerName; Tools }⁠

The tool listing the server fetched from an MCP server while producing
this response. Send the assistant message back unchanged, this block
included, so later requests use this listing instead of asking the MCP
server again.



Type MCPToolListing

defaultmcp\_tool\_listing

MCPServerName string



Tools [][BetaMCPTool](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

InputSchema map[string]any

Name string

Description string Optional



ContextManagement [BetaContextManagementResponse](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)⁠

Context management response.

Information about context management strategies applied during the request.



AppliedEdits []BetaContextManagementResponseAppliedEditUnion

List of context management edits that were applied.

One of the following:



type BetaClearToolUses20250919EditResponse struct { Type: "clear\_tool\_uses\_20250919"; ClearedInputTokens; ClearedToolUses }



Type ClearToolUses20250919

The type of context management edit applied.

defaultclear\_tool\_uses\_20250919



ClearedInputTokens int64

Number of input tokens cleared by this edit.

minimum0



ClearedToolUses int64

Number of tool uses that were cleared.

minimum0



type BetaClearThinking20251015EditResponse struct { Type: "clear\_thinking\_20251015"; ClearedInputTokens; ClearedThinkingTurns }⁠



Type ClearThinking20251015

The type of context management edit applied.

defaultclear\_thinking\_20251015



ClearedInputTokens int64

Number of input tokens cleared by this edit.

minimum0



ClearedThinkingTurns int64

Number of thinking turns that were cleared.

minimum0



Diagnostics [BetaDiagnostics](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Request-level diagnostics. `null` when the request did not supply `diagnostics`, or when it did and no prompt-cache divergence was detected.



CacheMissReason [BetaCacheMissReasonUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Explains why the prompt cache could not fully reuse the prefix from the request identified by `diagnostics.previous_message_id`. `null` means diagnosis is still pending — the response was serialized before the background comparison completed.

One of the following:



Model [Model](https://platform.claude.com/docs/en/api/go/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:



Role Assistant

Conversational role of the generated message.

This will always be `"assistant"`.

defaultassistant



StopDetails [BetaRefusalStopDetails](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Structured information about why model output stopped.

This is `null` when the `stop_reason` has no additional detail to report.



StopReason [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

The reason that we stopped.

This may be one the following values:

- `"end_turn"`: the model reached a natural stopping point
- `"max_tokens"`: we exceeded the requested `max_tokens` or the model's maximum
- `"stop_sequence"`: one of your provided custom `stop_sequences` was generated
- `"tool_use"`: the model invoked one or more tools
- `"pause_turn"`: we paused a long-running turn. You may provide the response back as-is in a subsequent request to let the model continue.
- `"refusal"`: when streaming classifiers intervene to handle potential policy violations
- `"model_context_window_exceeded"`: we exceeded the model's context window

In non-streaming mode this value is always non-null. In streaming mode, it is null in the `message_start` event and non-null otherwise.

One of the following:

const BetaStopReasonEndTurn [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "end\_turn"

const BetaStopReasonMaxTokens [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "max\_tokens"

const BetaStopReasonStopSequence [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "stop\_sequence"

const BetaStopReasonToolUse [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "tool\_use"

const BetaStopReasonPauseTurn [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "pause\_turn"

const BetaStopReasonCompaction [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "compaction"

const BetaStopReasonRefusal [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "refusal"

const BetaStopReasonModelContextWindowExceeded [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "model\_context\_window\_exceeded"



StopSequence string

Which custom stop sequence was generated, if any.

This value will be a non-null string if one of your custom stop sequences was generated.



Usage [BetaUsage](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Billing and rate-limit usage.

Anthropic's API bills and rate-limits by token counts, as tokens represent the underlying cost to our systems.

Under the hood, the API transforms requests into a format suitable for the model. The model's output then goes through a parsing stage before becoming an API response. As a result, the token counts in `usage` will not match one-to-one with the exact visible content of an API request or response.

For example, `output_tokens` will be non-zero, even for an empty string response from Claude.

Total input tokens in a request is the summation of `input_tokens`, `cache_creation_input_tokens`, and `cache_read_input_tokens`.



InputTransformations [][BetaInputTransformationUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Changes the API made to the request's input before showing it to the model,
and blocks that failed a binding check but were left unchanged: one entry per
block, in request order. Two entry types today. `thinking_dropped` — a
`thinking`, `redacted_thinking` or `connector_text` block from the request's
`messages` that was removed from the prompt instead of being shown to the
model because it failed a binding check. `thinking_mismatch_allowed` — a
`thinking` or `redacted_thinking` block that failed the conversation check
(the conversation before it differs from the one it was created in, or it
carries no record of one on a model that requires it) and was shown to the
model all the same, because that check is not enforced for this request.
More entry types may be added over time; ignore types you do not recognize.

Requires `anthropic-beta: thinking-binding-controls-2026-08-01`. Present on
every such response from a model that supports extended thinking, as `[]`
when there is no entry to report; without the beta, blocks are removed or
left in place all the same but nothing is reported. Removed blocks contribute
nothing to `usage.input_tokens`; blocks left in place count as sent. When
streaming, the array is final in `message_start`; the final `message_delta`
event carries it only when a server-side model fallback happened mid-stream,
in which case it holds the serving model's entries and replaces the one in
`message_start`.

One of the following:



type BetaThinkingDroppedInputTransformation struct { Type: "thinking\_dropped"; Path; Reason }



Type ThinkingDropped

Always `thinking_dropped` for this entry type.

defaultthinking\_dropped

Path string

Where the removed block was in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



Reason BetaThinkingDroppedInputTransformationReason

Which binding check removed the block: `model_binding_mismatch` — it was
created by a model whose reasoning the requested model may not read;
`prefix_binding_mismatch` — the conversation before it differs from the
conversation it was created in (the rest of that turn's consecutive thinking
blocks are removed with it, each with this reason);
`organization_binding_mismatch` — it was created under a different
organization (an Anthropic organization, AWS account or Google Cloud project)
and this organization is not one of its additional organizations;
`end_user_binding_mismatch` — it was created for a different end user, or
was removed by the consumer-organization binding. A block that would fail
several checks reports one reason, in this order of precedence:
`organization_binding_mismatch`, `end_user_binding_mismatch`,
`model_binding_mismatch`, `prefix_binding_mismatch`.

One of the following:

const BetaThinkingDroppedInputTransformationReasonModelBindingMismatch BetaThinkingDroppedInputTransformationReason = "model\_binding\_mismatch"

const BetaThinkingDroppedInputTransformationReasonPrefixBindingMismatch BetaThinkingDroppedInputTransformationReason = "prefix\_binding\_mismatch"

const BetaThinkingDroppedInputTransformationReasonOrganizationBindingMismatch BetaThinkingDroppedInputTransformationReason = "organization\_binding\_mismatch"

const BetaThinkingDroppedInputTransformationReasonEndUserBindingMismatch BetaThinkingDroppedInputTransformationReason = "end\_user\_binding\_mismatch"



type BetaThinkingMismatchAllowedInputTransformation struct { Type: "thinking\_mismatch\_allowed"; Path; Reason }



Type ThinkingMismatchAllowed

Always `thinking_mismatch_allowed` for this entry type.

defaultthinking\_mismatch\_allowed

Path string

Where the block is in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



Reason BetaThinkingMismatchAllowedInputTransformationReason

Which binding check the block failed; the block was shown to the model all
the same. Always `prefix_binding_mismatch` today — the conversation before
the block differs from the conversation it was created in, or the block
carries no record of one on a model that requires it. Were the check
enforced for this request, the block would have been removed or the request
rejected (`thinking.block_binding.prefix_mismatch_behavior`). A removal also
takes the rest of that turn's consecutive thinking blocks, whereas here each
block is checked on its own, so `thinking_mismatch_allowed` entries are a
lower bound on what enforcement would remove.

One of the following:

const BetaThinkingMismatchAllowedInputTransformationReasonModelBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "model\_binding\_mismatch"

const BetaThinkingMismatchAllowedInputTransformationReasonPrefixBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "prefix\_binding\_mismatch"

const BetaThinkingMismatchAllowedInputTransformationReasonOrganizationBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "organization\_binding\_mismatch"

const BetaThinkingMismatchAllowedInputTransformationReasonEndUserBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "end\_user\_binding\_mismatch"



type BetaRawMessageStopEvent struct { Type: "message\_stop" }



Type MessageStop

defaultmessage\_stop



type BetaRawMessageStreamEventUnion interface{…}

One of the following:



type BetaRawMessageStartEvent struct { Type: "message\_start"; Message }



Type MessageStart

defaultmessage\_start



Message [BetaMessage](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



type BetaRawMessageDeltaEvent struct { Type: "message\_delta"; ContextManagement; Delta; /\* 2 more \*/ }



type BetaRawMessageStopEvent struct { Type: "message\_stop" }



Type MessageStop

defaultmessage\_stop



type BetaRawContentBlockStartEvent struct { Type: "content\_block\_start"; ContentBlock; Index }



type BetaRawContentBlockDeltaEvent struct { Type: "content\_block\_delta"; Delta; Index }



Type ContentBlockDelta

defaultcontent\_block\_delta



Delta [BetaRawContentBlockDeltaUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:

Index int64



type BetaRawContentBlockStopEvent struct { Type: "content\_block\_stop"; Index }



Type ContentBlockStop

defaultcontent\_block\_stop

Index int64



type BetaRedactedThinkingBlock struct { Type: "redacted\_thinking"; Data }



Type RedactedThinking

defaultredacted\_thinking



Data string

The contents of this redacted thinking block, returned when portions of the model's thinking were safety-redacted. This field is opaque and encrypted, with no readable content.

Pass `redacted_thinking` blocks back to the API unchanged when continuing a multi-turn conversation.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.



type BetaRedactedThinkingBlockParam struct { Type: "redacted\_thinking"; Data }

Type RedactedThinking

Data string

The `data` value of this redacted thinking block, exactly as returned by the API in a previous response. Opaque and encrypted; pass it back unchanged.



type BetaRefusalStopDetails struct { Type: "refusal"; Category; Explanation; /\* 3 more \*/ }

Structured information about a refusal.



Type Refusal

defaultrefusal



Category BetaRefusalStopDetailsCategory

The policy category that triggered the refusal.

`null` when the refusal doesn't map to a named category.

One of the following:

const BetaRefusalStopDetailsCategoryCyber BetaRefusalStopDetailsCategory = "cyber"

The request could enable cyber harm, such as malware or exploit development. Benign cybersecurity work can also trigger this category.

const BetaRefusalStopDetailsCategoryBio BetaRefusalStopDetailsCategory = "bio"

The request could enable biological harm, such as dangerous lab methods. Beneficial life sciences work can also trigger this category.

const BetaRefusalStopDetailsCategoryFrontierLLM BetaRefusalStopDetailsCategory = "frontier\_llm"

The request could assist the development of competing AI models, which is restricted under [Anthropic's commercial terms](https://www.anthropic.com/legal/commercial-terms). Benign machine learning work can also trigger this category.

const BetaRefusalStopDetailsCategoryReasoningExtraction BetaRefusalStopDetailsCategory = "reasoning\_extraction"

The request asks the model to reproduce its internal reasoning in the response text. To get reasoning in a structured form instead, use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/adaptive-thinking).

const BetaRefusalStopDetailsCategoryGeneralHarms BetaRefusalStopDetailsCategory = "general\_harms"

The request could be related to an area that was determined as harmful. Benign work might sometimes trigger this category.



Explanation string

Human-readable explanation of the refusal.

This text is not guaranteed to be stable. `null` when no explanation is available for the category.



FallbackCreditToken string⁠

Opaque code that refunds the cache-miss cost when retrying this refused
request on the fallback model. Pass it as `fallback_credit_token` on the
retry request. Expires 5 minutes after the refusal.

The retry is sent either with the same request body (`system`, `messages`,
`tools`, and other render-shaping fields), or with the same body plus one
appended `assistant` message whose content is the partial text (with any
trailing whitespace stripped from the final text block) and paired
server-tool blocks from this refusal — which also authorizes that
appended turn as an assistant-prefill continuation on models that otherwise
disallow prefill. A token minted mid-server-tool-loop whose partial content
was continuable may only be redeemed the second way — if a same-body retry
is rejected with a 400 saying the token must be redeemed by continuing the
partial response, retry the second way instead. Either way: same workspace,
same platform; a mismatch is a 400. Resending a token for an already-warm
prefix is permitted but yields no additional credit.

`null` when the refused model isn't eligible for a fallback credit.



FallbackHasPrefillClaim bool⁠

Whether the accompanying `fallback_credit_token` may be redeemed with the
appended-assistant retry form. Only set when `fallback_credit_token` is
present.

`true`: retry by resending the same request body plus one appended
`assistant` message whose content is this response's `content` with any
trailing whitespace stripped from the final text block and unpaired
`tool_use` blocks omitted (the same appended-turn shape described on
`fallback_credit_token`), with the token attached. `false`: retry by
resending the original request body unchanged, with the token attached —
the appended-assistant form is not available for this refusal (no
continuable partial content, or the request uses `output_format` or a
`tool_choice` that forces tool use). One exception: when the request used
`output_format` or a forced `tool_choice` and the refusal arrived after
server tools (including MCP connector tools) had already executed, the
token may not be redeemable by either retry form; if the exact-body retry
is then rejected with a 400 saying the token must be redeemed by
continuing the partial response, discard the token and retry without it.

Advisory: if an appended-assistant retry is rejected with a 400 despite
`true`, fall back to resending the original request body with the token.

RecommendedModel string⁠

The server's suggested retry target for this refusal. Populated when a fallback attempt could not be made (the fallback model's rate limit was exhausted, or it was overloaded); names the fallback model the caller can retry directly. Null otherwise.



type BetaRequestDocumentBlockParam struct { Type: "document"; Source; CacheControl; /\* 3 more \*/ }

Type Document



Source BetaRequestDocumentBlockSourceUnionParam

One of the following:



type BetaBase64PDFSource struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte

MediaType ApplicationPDF



type BetaPlainTextSource struct { Type: "text"; Data; MediaType }

Type Text

Data string

MediaType TextPlain



type BetaContentBlockSourceParam struct { Type: "content"; Content }

Type Content



Content BetaContentBlockSourceContentUnionParam

One of the following:

string



[][BetaContentBlockSourceContentUnionParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



type BetaTextBlockParam struct { Type: "text"; Text; CacheControl; Citations }



type BetaImageBlockParam struct { Type: "image"; Source; CacheControl; Transformations }



type BetaURLPDFSourceParam struct { Type: "url"; URL }

Type URL

URL string



type BetaFileDocumentSourceParam struct { Type: "file"; FileID }

Type File

FileID string



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [BetaCitationsConfigParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Enabled bool Optional



Context string Optional

minLength1



Title string Optional

minLength1

maxLength500



type BetaRequestMCPServerToolConfigurationParam struct { AllowedTools; Enabled }

AllowedTools []string Optional

Enabled bool Optional



type BetaRequestMCPServerURLDefinitionParam struct { Type: "url"; Name; URL; /\* 2 more \*/ }

Type URL

Name string

URL string

AuthorizationToken string Optional



ToolConfiguration [BetaRequestMCPServerToolConfigurationParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

AllowedTools []string Optional

Enabled bool Optional



type BetaRequestMCPToolResultBlockParam struct { Type: "mcp\_tool\_result"; ToolUseID; CacheControl; /\* 2 more \*/ }

Type MCPToolResult



ToolUseID string

pattern^[a-zA-Z0-9\_-]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Content BetaRequestMCPToolResultBlockParamContentUnion Optional

One of the following:

string



[][BetaTextBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type Text



Text string

minLength1



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [][BetaTextCitationParamUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

One of the following:



type BetaCitationCharLocationParam struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type CharLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndCharIndex int64



StartCharIndex int64

minimum0



type BetaCitationPageLocationParam struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type PageLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndPageNumber int64



StartPageNumber int64

minimum1



type BetaCitationContentBlockLocationParam struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type ContentBlockLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type BetaCitationWebSearchResultLocationParam struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }

Type WebSearchResultLocation

CitedText string

EncryptedIndex string



Title string

minLength1

maxLength512



URL string

minLength1



type BetaCitationSearchResultLocationParam struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }

Type SearchResultLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



SearchResultIndex int64

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

Source string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0

Title string

IsError bool Optional



type BetaRequestToolAdditionBlockParam struct { Type: "tool\_addition"; Tool; CacheControl }

Mid-conversation directive to make a tool available.

`tool` is a reference to a tool (or MCP toolset) declared in the
request's `tools`. Under the `inline-tools-2026-09-15` beta it may
instead be a reference to a tool defined earlier in `messages`, or a
`tool_definition` object that carries an inline tool definition in
`definition` (the same object a `tools` entry holds). An `mcp_toolset`
definition also requires the `mcp-client-2026-09-15` beta. The tool is
offered to the model from this point in the conversation onward.

Type ToolAddition



Tool BetaRequestToolAdditionBlockToolUnionParam

One of the following:



type BetaToolChangeToolReferenceParam struct { Type: "tool\_reference"; Name }

Reference to a single tool, by the name the model uses to call it: a
tool declared in `tools` or defined by an earlier `tool_addition`
block. Does not accept the composed `{server}_{name}` form the server
assigns to MCP-resolved tools; use `mcp_tool_reference` or
`mcp_toolset_reference` for those.

Type ToolReference



Name string

pattern^[a-zA-Z0-9\_-]{1,128}$



type BetaToolChangeMCPToolReferenceParam struct { Type: "mcp\_tool\_reference"; Name; ServerName }⁠

Reference to a single MCP tool by its server and remote name; the
same `server_name`/`name` pair `mcp_tool_use` carries.

Type MCPToolReference

Name string

ServerName string



type BetaToolChangeMCPToolsetReferenceParam struct { Type: "mcp\_toolset\_reference"; ServerName }⁠

Reference to every tool in the named MCP server's toolset.

Type MCPToolsetReference

ServerName string



type BetaToolChangeToolDefinitionParam struct { Type: "tool\_definition"; Definition }⁠

A tool defined by value: `definition` is a `tools` entry (any kind
`tools` accepts, an MCP toolset included). An `mcp_toolset` given here
also requires the `mcp-client-2026-09-15` beta.

Type ToolDefinition



Definition [BetaToolUnionParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaRequestToolRemovalBlockParam struct { Type: "tool\_removal"; Tool; CacheControl }

Mid-conversation directive to withdraw a tool.

`tool` references a tool (or MCP toolset) by name: one declared in the
request's `tools` or defined earlier in `messages`. It is no longer
offered to the model from this point in the conversation onward.

Type ToolRemoval



Tool BetaRequestToolRemovalBlockToolUnionParam

One of the following:



type BetaToolChangeToolReferenceParam struct { Type: "tool\_reference"; Name }

Reference to a single tool, by the name the model uses to call it: a
tool declared in `tools` or defined by an earlier `tool_addition`
block. Does not accept the composed `{server}_{name}` form the server
assigns to MCP-resolved tools; use `mcp_tool_reference` or
`mcp_toolset_reference` for those.

Type ToolReference



Name string

pattern^[a-zA-Z0-9\_-]{1,128}$



type BetaToolChangeMCPToolReferenceParam struct { Type: "mcp\_tool\_reference"; Name; ServerName }⁠

Reference to a single MCP tool by its server and remote name; the
same `server_name`/`name` pair `mcp_tool_use` carries.

Type MCPToolReference

Name string

ServerName string



type BetaToolChangeMCPToolsetReferenceParam struct { Type: "mcp\_toolset\_reference"; ServerName }⁠

Reference to every tool in the named MCP server's toolset.

Type MCPToolsetReference

ServerName string



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaResponseTool struct { Type: "custom"; InputSchema; Name; /\* 6 more \*/ }

A custom tool definition, as sent.

Type BetaResponseToolType Optional



InputSchema [BetaResponseToolInputSchema](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

[JSON schema](https://json-schema.org/draft/2020-12) for this tool's input.

This defines the shape of the `input` that your tool accepts and that the model will produce.

Type Object

Properties map[string]any Optional

Required []string Optional



Name string

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

minLength1

maxLength128

pattern^[a-zA-Z0-9\_-]{1,128}$



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



Description string Optional

Description of what this tool does.

Tool descriptions should be as detailed as possible. The more information that the model has about what the tool is and how to use it, the better it will perform. You can use natural language descriptions to reinforce important aspects of the tool input JSON schema.

EagerInputStreaming bool Optional

Enable eager input streaming for this tool. When true, tool input parameters will be streamed incrementally as they are generated, and types will be inferred on-the-fly rather than buffering the full JSON output. When false, streaming is disabled for this tool even if the fine-grained-tool-streaming beta is active. When null (default), uses the default behavior based on beta headers.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaResponseToolAdditionBlock struct { Type: "tool\_addition"; Tool }

An entry of a `compaction` block's `tool_changes`: a tool the
compacted range made available, as a reference to a `tools` entry or
MCP toolset, or as the tool definition in effect at the end of the
range, by value. Send it back unchanged.



Type ToolAddition

defaulttool\_addition



Tool BetaResponseToolAdditionBlockToolUnion

The tool made available: a reference to a `tools` entry or MCP toolset, or a `tool_definition` carrying the definition by value.

One of the following:



type BetaResponseToolChangeToolReference struct { Type: "tool\_reference"; Name }

Reference to a single tool, by the name the model uses to call it, as
a `compaction` block's `tool_changes` entry reports it: a tool
declared in `tools` or defined by an earlier `tool_addition` block.
Send it back unchanged with the block.



Type ToolReference

defaulttool\_reference

Name string



type BetaResponseToolChangeMCPToolReference struct { Type: "mcp\_tool\_reference"; Name; ServerName }

Reference to a single MCP tool, by its server and its name on that
server, as a `compaction` block's `tool_changes` entry reports it.
Send it back unchanged with the block.



Type MCPToolReference

defaultmcp\_tool\_reference

Name string

ServerName string



type BetaResponseToolChangeMCPToolsetReference struct { Type: "mcp\_toolset\_reference"; ServerName }

Reference to every tool in the named MCP server's toolset, as a
`compaction` block's `tool_changes` entry reports it. Send it back
unchanged with the block.



Type MCPToolsetReference

defaultmcp\_toolset\_reference

ServerName string



type BetaToolChangeToolDefinition struct { Type: "tool\_definition"; Definition }

A tool defined by value, as a `compaction` block's `tool_changes` entry
reports it: `definition` is the tool's definition as it was sent, in the
form of a `tools` entry, without `cache_control`. Send it back unchanged
with the block.



Type ToolDefinition

defaulttool\_definition



Definition [BetaResponseToolUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



type BetaResponseToolChangeMCPToolReference struct { Type: "mcp\_tool\_reference"; Name; ServerName }

Reference to a single MCP tool, by its server and its name on that
server, as a `compaction` block's `tool_changes` entry reports it.
Send it back unchanged with the block.



Type MCPToolReference

defaultmcp\_tool\_reference

Name string

ServerName string



type BetaResponseToolChangeMCPToolsetReference struct { Type: "mcp\_toolset\_reference"; ServerName }

Reference to every tool in the named MCP server's toolset, as a
`compaction` block's `tool_changes` entry reports it. Send it back
unchanged with the block.



Type MCPToolsetReference

defaultmcp\_toolset\_reference

ServerName string



type BetaResponseToolChangeToolReference struct { Type: "tool\_reference"; Name }

Reference to a single tool, by the name the model uses to call it, as
a `compaction` block's `tool_changes` entry reports it: a tool
declared in `tools` or defined by an earlier `tool_addition` block.
Send it back unchanged with the block.



Type ToolReference

defaulttool\_reference

Name string



type BetaResponseToolInputSchema struct { Type: "object"; Properties; Required }

[JSON schema](https://json-schema.org/draft/2020-12) for this tool's input.

This defines the shape of the `input` that your tool accepts and that the model will produce.

Type Object

Properties map[string]any Optional

Required []string Optional



type BetaResponseToolRemovalBlock struct { Type: "tool\_removal"; Tool }

An entry of a `compaction` block's `tool_changes`: a tool of the
request's `tools` (or an MCP tool or toolset) that the compacted range
withdrew. Send it back unchanged.



Type ToolRemoval

defaulttool\_removal



Tool BetaResponseToolRemovalBlockToolUnion

A reference to the withdrawn `tools` entry, MCP tool or MCP toolset.

One of the following:



type BetaResponseToolChangeToolReference struct { Type: "tool\_reference"; Name }

Reference to a single tool, by the name the model uses to call it, as
a `compaction` block's `tool_changes` entry reports it: a tool
declared in `tools` or defined by an earlier `tool_addition` block.
Send it back unchanged with the block.



Type ToolReference

defaulttool\_reference

Name string



type BetaResponseToolChangeMCPToolReference struct { Type: "mcp\_tool\_reference"; Name; ServerName }

Reference to a single MCP tool, by its server and its name on that
server, as a `compaction` block's `tool_changes` entry reports it.
Send it back unchanged with the block.



Type MCPToolReference

defaultmcp\_tool\_reference

Name string

ServerName string



type BetaResponseToolChangeMCPToolsetReference struct { Type: "mcp\_toolset\_reference"; ServerName }

Reference to every tool in the named MCP server's toolset, as a
`compaction` block's `tool_changes` entry reports it. Send it back
unchanged with the block.



Type MCPToolsetReference

defaultmcp\_toolset\_reference

ServerName string



type BetaResponseToolUnion interface{…}

One of the following:



type BetaResponseTool struct { Type: "custom"; InputSchema; Name; /\* 6 more \*/ }

A custom tool definition, as sent.



type BetaToolBash20241022 struct { Type: "bash\_20241022"; Name; AllowedCallers; /\* 4 more \*/ }⁠



type BetaToolBash20250124 struct { Type: "bash\_20250124"; Name; AllowedCallers; /\* 4 more \*/ }



type BetaCodeExecutionTool20250522 struct { Type: "code\_execution\_20250522"; Name; AllowedCallers; /\* 3 more \*/ }



type BetaCodeExecutionTool20250825 struct { Type: "code\_execution\_20250825"; Name; AllowedCallers; /\* 3 more \*/ }



type BetaCodeExecutionTool20260120 struct { Type: "code\_execution\_20260120"; Name; AllowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).



type BetaCodeExecutionTool20260521 struct { Type: "code\_execution\_20260521"; Name; AllowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence.



type BetaBrowserToolset20260801 struct { Type: "browser\_toolset\_20260801"; CacheControl; Configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

Type BrowserToolset20260801



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Configs [BetaBrowserToolsetConfigs](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



type BetaToolComputerUse20241022 struct { Type: "computer\_20241022"; DisplayHeightPx; DisplayWidthPx; /\* 7 more \*/ }⁠



type BetaMemoryTool20250818 struct { Type: "memory\_20250818"; Name; AllowedCallers; /\* 4 more \*/ }



type BetaToolComputerUse20250124 struct { Type: "computer\_20250124"; DisplayHeightPx; DisplayWidthPx; /\* 7 more \*/ }⁠



type BetaToolTextEditor20241022 struct { Type: "text\_editor\_20241022"; Name; AllowedCallers; /\* 4 more \*/ }⁠



type BetaToolComputerUse20251124 struct { Type: "computer\_20251124"; DisplayHeightPx; DisplayWidthPx; /\* 8 more \*/ }⁠



type BetaComputerToolset20260801 struct { Type: "computer\_toolset\_20260801"; CacheControl; Configs }

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.

Type ComputerToolset20260801



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Configs [BetaComputerToolsetConfigs](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



type BetaToolTextEditor20250124 struct { Type: "text\_editor\_20250124"; Name; AllowedCallers; /\* 4 more \*/ }



type BetaToolTextEditor20250429 struct { Type: "text\_editor\_20250429"; Name; AllowedCallers; /\* 4 more \*/ }



type BetaToolTextEditor20250728 struct { Type: "text\_editor\_20250728"; Name; AllowedCallers; /\* 5 more \*/ }



type BetaWebSearchTool20250305 struct { Type: "web\_search\_20250305"; Name; AllowedCallers; /\* 7 more \*/ }



type BetaWebFetchTool20250910 struct { Type: "web\_fetch\_20250910"; Name; AllowedCallers; /\* 9 more \*/ }



type BetaWebSearchTool20260209 struct { Type: "web\_search\_20260209"; Name; AllowedCallers; /\* 7 more \*/ }



type BetaWebFetchTool20260209 struct { Type: "web\_fetch\_20260209"; Name; AllowedCallers; /\* 9 more \*/ }



type BetaWebFetchTool20260309 struct { Type: "web\_fetch\_20260309"; Name; AllowedCallers; /\* 10 more \*/ }

Web fetch tool with use\_cache parameter for bypassing cached content.



type BetaWebSearchTool20260318 struct { Type: "web\_search\_20260318"; Name; AllowedCallers; /\* 8 more \*/ }



type BetaWebFetchTool20260318 struct { Type: "web\_fetch\_20260318"; Name; AllowedCallers; /\* 11 more \*/ }



type BetaAdvisorTool20260301 struct { Type: "advisor\_20260301"; Model; Name; /\* 7 more \*/ }⁠



type BetaToolSearchToolBm25\_20251119 struct { Type; Name; AllowedCallers; /\* 3 more \*/ }



type BetaToolSearchToolRegex20251119 struct { Type; Name; AllowedCallers; /\* 3 more \*/ }



type BetaMCPToolset struct { Type: "mcp\_toolset"; MCPServerName; CacheControl; /\* 3 more \*/ }⁠

Configuration for a group of tools from an MCP server.

Allows configuring enabled status and defer\_loading for all tools
from an MCP server, with optional per-tool overrides.



type BetaSearchResultBlockParam struct { Type: "search\_result"; Content; Source; /\* 3 more \*/ }

Type SearchResult



Content [][BetaTextBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type Text



Text string

minLength1



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [][BetaTextCitationParamUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

One of the following:



type BetaCitationCharLocationParam struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type CharLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndCharIndex int64



StartCharIndex int64

minimum0



type BetaCitationPageLocationParam struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type PageLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndPageNumber int64



StartPageNumber int64

minimum1



type BetaCitationContentBlockLocationParam struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type ContentBlockLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type BetaCitationWebSearchResultLocationParam struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }

Type WebSearchResultLocation

CitedText string

EncryptedIndex string



Title string

minLength1

maxLength512



URL string

minLength1



type BetaCitationSearchResultLocationParam struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }

Type SearchResultLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



SearchResultIndex int64

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

Source string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0

Title string

Source string

Title string



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [BetaCitationsConfigParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Enabled bool Optional



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolUsage struct { WebFetchRequests; WebSearchRequests }



WebFetchRequests int64

The number of web fetch tool requests.

default0

minimum0



WebSearchRequests int64

The number of web search tool requests.

default0

minimum0



type BetaServerToolUseBlock struct { Type: "server\_tool\_use"; ID; Input; /\* 2 more \*/ }



Type ServerToolUse

defaultserver\_tool\_use



ID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

Input map[string]any



Name BetaServerToolUseBlockName

One of the following:

const BetaServerToolUseBlockNameAdvisor BetaServerToolUseBlockName = "advisor"⁠

const BetaServerToolUseBlockNameWebSearch BetaServerToolUseBlockName = "web\_search"

const BetaServerToolUseBlockNameWebFetch BetaServerToolUseBlockName = "web\_fetch"

const BetaServerToolUseBlockNameCodeExecution BetaServerToolUseBlockName = "code\_execution"

const BetaServerToolUseBlockNameBashCodeExecution BetaServerToolUseBlockName = "bash\_code\_execution"

const BetaServerToolUseBlockNameTextEditorCodeExecution BetaServerToolUseBlockName = "text\_editor\_code\_execution"

const BetaServerToolUseBlockNameToolSearchToolRegex BetaServerToolUseBlockName = "tool\_search\_tool\_regex"

const BetaServerToolUseBlockNameToolSearchToolBm25 BetaServerToolUseBlockName = "tool\_search\_tool\_bm25"



Caller BetaServerToolUseBlockCallerUnion Optional

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolUseBlockParam struct { Type: "server\_tool\_use"; ID; Input; /\* 3 more \*/ }

Type ServerToolUse



ID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$

Input map[string]any



Name BetaServerToolUseBlockParamName

One of the following:

const BetaServerToolUseBlockParamNameAdvisor BetaServerToolUseBlockParamName = "advisor"⁠

const BetaServerToolUseBlockParamNameWebSearch BetaServerToolUseBlockParamName = "web\_search"

const BetaServerToolUseBlockParamNameWebFetch BetaServerToolUseBlockParamName = "web\_fetch"

const BetaServerToolUseBlockParamNameCodeExecution BetaServerToolUseBlockParamName = "code\_execution"

const BetaServerToolUseBlockParamNameBashCodeExecution BetaServerToolUseBlockParamName = "bash\_code\_execution"

const BetaServerToolUseBlockParamNameTextEditorCodeExecution BetaServerToolUseBlockParamName = "text\_editor\_code\_execution"

const BetaServerToolUseBlockParamNameToolSearchToolRegex BetaServerToolUseBlockParamName = "tool\_search\_tool\_regex"

const BetaServerToolUseBlockParamNameToolSearchToolBm25 BetaServerToolUseBlockParamName = "tool\_search\_tool\_bm25"



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Caller BetaServerToolUseBlockParamCallerUnion Optional

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaSignatureDelta struct { Type: "signature\_delta"; Signature }



Type SignatureDelta

defaultsignature\_delta

Signature string

The `signature` for this thinking block: an opaque value used to verify that the block was generated by Claude when it is passed back to the API. Delivered in a `signature_delta` event just before the block's `content_block_stop` event.



type BetaSkillParams struct { Type; SkillID; Version }

Specification for a skill to be loaded in a container (request model).



Type BetaSkillParamsType

Type of skill - either 'anthropic' (built-in) or 'custom' (user-defined)

One of the following:

const BetaSkillParamsTypeAnthropic BetaSkillParamsType = "anthropic"

const BetaSkillParamsTypeCustom BetaSkillParamsType = "custom"



SkillID string

Skill ID

minLength1

maxLength64



Version string Optional

Skill version or 'latest' for most recent version

minLength1

maxLength64



type BetaStopReason string

One of the following:

const BetaStopReasonEndTurn [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "end\_turn"

const BetaStopReasonMaxTokens [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "max\_tokens"

const BetaStopReasonStopSequence [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "stop\_sequence"

const BetaStopReasonToolUse [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "tool\_use"

const BetaStopReasonPauseTurn [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "pause\_turn"

const BetaStopReasonCompaction [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "compaction"

const BetaStopReasonRefusal [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "refusal"

const BetaStopReasonModelContextWindowExceeded [BetaStopReason](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "model\_context\_window\_exceeded"



type BetaSummarizeCompaction struct { Type: "summarize"; Instructions }

Compact the whole conversation and return a signed `compaction` block,
alone, that a later request sends back first in `messages`, in place of
the messages it summarizes. There is no trigger and no pause flag: sending
the parameter compacts, and nothing is sampled after the block.

The summarization prompt is the server's own unless `instructions` are
given, which then replace it for this request; a value that is empty or
only whitespace counts as absent.

Type Summarize



Instructions string Optional

Replaces the server's default summarization prompt for this request. An empty or whitespace-only value counts as absent.

maxLength16384



type BetaSystemMessageOutputConfigParam struct { Effort }

Per-message output configuration on a role:"system" input message.

Fields here apply per-turn; `format` remains top-level only. An
empty `{}` is accepted on a message that carries content; a message
with neither content nor output\_config fields is rejected.



Effort BetaSystemMessageOutputConfigEffort Optional

How much effort the model should put into its response. Higher effort levels may result in more thorough analysis but take longer.

Valid values are `low`, `medium`, `high`, `xhigh`, or `max`.

One of the following:

const BetaSystemMessageOutputConfigEffortLow BetaSystemMessageOutputConfigEffort = "low"

const BetaSystemMessageOutputConfigEffortMedium BetaSystemMessageOutputConfigEffort = "medium"

const BetaSystemMessageOutputConfigEffortHigh BetaSystemMessageOutputConfigEffort = "high"

const BetaSystemMessageOutputConfigEffortXhigh BetaSystemMessageOutputConfigEffort = "xhigh"

const BetaSystemMessageOutputConfigEffortMax BetaSystemMessageOutputConfigEffort = "max"



type BetaTextBlock struct { Type: "text"; Citations; Text }



Type Text

defaulttext



Citations [][BetaTextCitationUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Citations supporting the text block.

The type of citation returned will depend on the type of document being cited. Citing a PDF results in `page_location`, plain text results in `char_location`, and content document results in `content_block_location`.

One of the following:



type BetaCitationCharLocation struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type CharLocation

defaultchar\_location

CitedText string



DocumentIndex int64

minimum0

DocumentTitle string

EndCharIndex int64

FileID string



StartCharIndex int64

minimum0



type BetaCitationPageLocation struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type PageLocation

defaultpage\_location

CitedText string



DocumentIndex int64

minimum0

DocumentTitle string

EndPageNumber int64

FileID string



StartPageNumber int64

minimum1



type BetaCitationContentBlockLocation struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type ContentBlockLocation

defaultcontent\_block\_location



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0

DocumentTitle string



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

FileID string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type BetaCitationsWebSearchResultLocation struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }



Type WebSearchResultLocation

defaultweb\_search\_result\_location

CitedText string

EncryptedIndex string



Title string

maxLength512

URL string



type BetaCitationSearchResultLocation struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }



Type SearchResultLocation

defaultsearch\_result\_location



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



SearchResultIndex int64

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

Source string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0

Title string

Text string



type BetaTextBlockParam struct { Type: "text"; Text; CacheControl; Citations }

Type Text



Text string

minLength1



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [][BetaTextCitationParamUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

One of the following:



type BetaCitationCharLocationParam struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type CharLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndCharIndex int64



StartCharIndex int64

minimum0



type BetaCitationPageLocationParam struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type PageLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndPageNumber int64



StartPageNumber int64

minimum1



type BetaCitationContentBlockLocationParam struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type ContentBlockLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type BetaCitationWebSearchResultLocationParam struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }

Type WebSearchResultLocation

CitedText string

EncryptedIndex string



Title string

minLength1

maxLength512



URL string

minLength1



type BetaCitationSearchResultLocationParam struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }

Type SearchResultLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



SearchResultIndex int64

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

Source string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0

Title string



type BetaTextCitationUnion interface{…}

One of the following:



type BetaCitationCharLocation struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type CharLocation

defaultchar\_location

CitedText string



DocumentIndex int64

minimum0

DocumentTitle string

EndCharIndex int64

FileID string



StartCharIndex int64

minimum0



type BetaCitationPageLocation struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type PageLocation

defaultpage\_location

CitedText string



DocumentIndex int64

minimum0

DocumentTitle string

EndPageNumber int64

FileID string



StartPageNumber int64

minimum1



type BetaCitationContentBlockLocation struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 4 more \*/ }



Type ContentBlockLocation

defaultcontent\_block\_location



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0

DocumentTitle string



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.

FileID string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type BetaCitationsWebSearchResultLocation struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }



Type WebSearchResultLocation

defaultweb\_search\_result\_location

CitedText string

EncryptedIndex string



Title string

maxLength512

URL string



type BetaCitationSearchResultLocation struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }



Type SearchResultLocation

defaultsearch\_result\_location



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



SearchResultIndex int64

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

Source string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0

Title string



type BetaTextCitationParamUnion interface{…}

One of the following:



type BetaCitationCharLocationParam struct { Type: "char\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type CharLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndCharIndex int64



StartCharIndex int64

minimum0



type BetaCitationPageLocationParam struct { Type: "page\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type PageLocation

CitedText string



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500

EndPageNumber int64



StartPageNumber int64

minimum1



type BetaCitationContentBlockLocationParam struct { Type: "content\_block\_location"; CitedText; DocumentIndex; /\* 3 more \*/ }

Type ContentBlockLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



DocumentIndex int64

minimum0



DocumentTitle string

minLength1

maxLength500



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0



type BetaCitationWebSearchResultLocationParam struct { Type: "web\_search\_result\_location"; CitedText; EncryptedIndex; /\* 2 more \*/ }

Type WebSearchResultLocation

CitedText string

EncryptedIndex string



Title string

minLength1

maxLength512



URL string

minLength1



type BetaCitationSearchResultLocationParam struct { Type: "search\_result\_location"; CitedText; EndBlockIndex; /\* 4 more \*/ }

Type SearchResultLocation



CitedText string

The full text of the cited block range, concatenated.

Always equals the contents of `content[start_block_index:end_block_index]` joined together. The text block is the minimal citable unit; this field is never a substring of a single block. Not counted toward output tokens, and not counted toward input tokens when sent back in subsequent turns.



EndBlockIndex int64

Exclusive 0-based end index of the cited block range in the source's `content` array.

Always greater than `start_block_index`; a single-block citation has `end_block_index = start_block_index + 1`.



SearchResultIndex int64

0-based index of the cited search result among all `search_result` content blocks in the request, in the order they appear across messages and tool results.

Counted separately from `document_index`; server-side web search results are not included in this count.

minimum0

Source string



StartBlockIndex int64

0-based index of the first cited block in the source's `content` array.

minimum0

Title string



type BetaTextDelta struct { Type: "text\_delta"; Text }



Type TextDelta

defaulttext\_delta

Text string



type BetaTextEditorCodeExecutionCreateResultBlock struct { Type: "text\_editor\_code\_execution\_create\_result"; IsFileUpdate }



Type TextEditorCodeExecutionCreateResult

defaulttext\_editor\_code\_execution\_create\_result

IsFileUpdate bool



type BetaTextEditorCodeExecutionCreateResultBlockParam struct { Type: "text\_editor\_code\_execution\_create\_result"; IsFileUpdate }

Type TextEditorCodeExecutionCreateResult

IsFileUpdate bool



type BetaTextEditorCodeExecutionStrReplaceResultBlock struct { Type: "text\_editor\_code\_execution\_str\_replace\_result"; Lines; NewLines; /\* 3 more \*/ }



Type TextEditorCodeExecutionStrReplaceResult

defaulttext\_editor\_code\_execution\_str\_replace\_result

Lines []string

NewLines int64

NewStart int64

OldLines int64

OldStart int64



type BetaTextEditorCodeExecutionStrReplaceResultBlockParam struct { Type: "text\_editor\_code\_execution\_str\_replace\_result"; Lines; NewLines; /\* 3 more \*/ }

Type TextEditorCodeExecutionStrReplaceResult

Lines []string Optional

NewLines int64 Optional

NewStart int64 Optional

OldLines int64 Optional

OldStart int64 Optional



type BetaTextEditorCodeExecutionToolResultBlock struct { Type: "text\_editor\_code\_execution\_tool\_result"; Content; ToolUseID }



Type TextEditorCodeExecutionToolResult

defaulttext\_editor\_code\_execution\_tool\_result



Content BetaTextEditorCodeExecutionToolResultBlockContentUnion

One of the following:



type BetaTextEditorCodeExecutionToolResultError struct { Type: "text\_editor\_code\_execution\_tool\_result\_error"; ErrorCode; ErrorMessage }



Type TextEditorCodeExecutionToolResultError

defaulttext\_editor\_code\_execution\_tool\_result\_error



ErrorCode BetaTextEditorCodeExecutionToolResultErrorErrorCode

One of the following:

const BetaTextEditorCodeExecutionToolResultErrorErrorCodeInvalidToolInput BetaTextEditorCodeExecutionToolResultErrorErrorCode = "invalid\_tool\_input"

const BetaTextEditorCodeExecutionToolResultErrorErrorCodeUnavailable BetaTextEditorCodeExecutionToolResultErrorErrorCode = "unavailable"

const BetaTextEditorCodeExecutionToolResultErrorErrorCodeTooManyRequests BetaTextEditorCodeExecutionToolResultErrorErrorCode = "too\_many\_requests"

const BetaTextEditorCodeExecutionToolResultErrorErrorCodeExecutionTimeExceeded BetaTextEditorCodeExecutionToolResultErrorErrorCode = "execution\_time\_exceeded"

const BetaTextEditorCodeExecutionToolResultErrorErrorCodeFileNotFound BetaTextEditorCodeExecutionToolResultErrorErrorCode = "file\_not\_found"

ErrorMessage string



type BetaTextEditorCodeExecutionViewResultBlock struct { Type: "text\_editor\_code\_execution\_view\_result"; Content; FileType; /\* 3 more \*/ }



Type TextEditorCodeExecutionViewResult

defaulttext\_editor\_code\_execution\_view\_result

Content string



FileType BetaTextEditorCodeExecutionViewResultBlockFileType

One of the following:

const BetaTextEditorCodeExecutionViewResultBlockFileTypeText BetaTextEditorCodeExecutionViewResultBlockFileType = "text"

const BetaTextEditorCodeExecutionViewResultBlockFileTypeImage BetaTextEditorCodeExecutionViewResultBlockFileType = "image"

const BetaTextEditorCodeExecutionViewResultBlockFileTypePDF BetaTextEditorCodeExecutionViewResultBlockFileType = "pdf"

NumLines int64

StartLine int64

TotalLines int64



type BetaTextEditorCodeExecutionCreateResultBlock struct { Type: "text\_editor\_code\_execution\_create\_result"; IsFileUpdate }



Type TextEditorCodeExecutionCreateResult

defaulttext\_editor\_code\_execution\_create\_result

IsFileUpdate bool



type BetaTextEditorCodeExecutionStrReplaceResultBlock struct { Type: "text\_editor\_code\_execution\_str\_replace\_result"; Lines; NewLines; /\* 3 more \*/ }



Type TextEditorCodeExecutionStrReplaceResult

defaulttext\_editor\_code\_execution\_str\_replace\_result

Lines []string

NewLines int64

NewStart int64

OldLines int64

OldStart int64



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaTextEditorCodeExecutionToolResultBlockParam struct { Type: "text\_editor\_code\_execution\_tool\_result"; Content; ToolUseID; CacheControl }

Type TextEditorCodeExecutionToolResult



Content BetaTextEditorCodeExecutionToolResultBlockParamContentUnion

One of the following:



type BetaTextEditorCodeExecutionToolResultErrorParam struct { Type: "text\_editor\_code\_execution\_tool\_result\_error"; ErrorCode; ErrorMessage }

Type TextEditorCodeExecutionToolResultError



ErrorCode BetaTextEditorCodeExecutionToolResultErrorParamErrorCode

One of the following:

const BetaTextEditorCodeExecutionToolResultErrorParamErrorCodeInvalidToolInput BetaTextEditorCodeExecutionToolResultErrorParamErrorCode = "invalid\_tool\_input"

const BetaTextEditorCodeExecutionToolResultErrorParamErrorCodeUnavailable BetaTextEditorCodeExecutionToolResultErrorParamErrorCode = "unavailable"

const BetaTextEditorCodeExecutionToolResultErrorParamErrorCodeTooManyRequests BetaTextEditorCodeExecutionToolResultErrorParamErrorCode = "too\_many\_requests"

const BetaTextEditorCodeExecutionToolResultErrorParamErrorCodeExecutionTimeExceeded BetaTextEditorCodeExecutionToolResultErrorParamErrorCode = "execution\_time\_exceeded"

const BetaTextEditorCodeExecutionToolResultErrorParamErrorCodeFileNotFound BetaTextEditorCodeExecutionToolResultErrorParamErrorCode = "file\_not\_found"

ErrorMessage string Optional



type BetaTextEditorCodeExecutionViewResultBlockParam struct { Type: "text\_editor\_code\_execution\_view\_result"; Content; FileType; /\* 3 more \*/ }

Type TextEditorCodeExecutionViewResult

Content string



FileType BetaTextEditorCodeExecutionViewResultBlockParamFileType

One of the following:

const BetaTextEditorCodeExecutionViewResultBlockParamFileTypeText BetaTextEditorCodeExecutionViewResultBlockParamFileType = "text"

const BetaTextEditorCodeExecutionViewResultBlockParamFileTypeImage BetaTextEditorCodeExecutionViewResultBlockParamFileType = "image"

const BetaTextEditorCodeExecutionViewResultBlockParamFileTypePDF BetaTextEditorCodeExecutionViewResultBlockParamFileType = "pdf"

NumLines int64 Optional

StartLine int64 Optional

TotalLines int64 Optional



type BetaTextEditorCodeExecutionCreateResultBlockParam struct { Type: "text\_editor\_code\_execution\_create\_result"; IsFileUpdate }

Type TextEditorCodeExecutionCreateResult

IsFileUpdate bool



type BetaTextEditorCodeExecutionStrReplaceResultBlockParam struct { Type: "text\_editor\_code\_execution\_str\_replace\_result"; Lines; NewLines; /\* 3 more \*/ }

Type TextEditorCodeExecutionStrReplaceResult

Lines []string Optional

NewLines int64 Optional

NewStart int64 Optional

OldLines int64 Optional

OldStart int64 Optional



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaTextEditorCodeExecutionToolResultError struct { Type: "text\_editor\_code\_execution\_tool\_result\_error"; ErrorCode; ErrorMessage }



Type TextEditorCodeExecutionToolResultError

defaulttext\_editor\_code\_execution\_tool\_result\_error



ErrorCode BetaTextEditorCodeExecutionToolResultErrorErrorCode

One of the following:

const BetaTextEditorCodeExecutionToolResultErrorErrorCodeInvalidToolInput BetaTextEditorCodeExecutionToolResultErrorErrorCode = "invalid\_tool\_input"

const BetaTextEditorCodeExecutionToolResultErrorErrorCodeUnavailable BetaTextEditorCodeExecutionToolResultErrorErrorCode = "unavailable"

const BetaTextEditorCodeExecutionToolResultErrorErrorCodeTooManyRequests BetaTextEditorCodeExecutionToolResultErrorErrorCode = "too\_many\_requests"

const BetaTextEditorCodeExecutionToolResultErrorErrorCodeExecutionTimeExceeded BetaTextEditorCodeExecutionToolResultErrorErrorCode = "execution\_time\_exceeded"

const BetaTextEditorCodeExecutionToolResultErrorErrorCodeFileNotFound BetaTextEditorCodeExecutionToolResultErrorErrorCode = "file\_not\_found"

ErrorMessage string



type BetaTextEditorCodeExecutionToolResultErrorParam struct { Type: "text\_editor\_code\_execution\_tool\_result\_error"; ErrorCode; ErrorMessage }

Type TextEditorCodeExecutionToolResultError



ErrorCode BetaTextEditorCodeExecutionToolResultErrorParamErrorCode

One of the following:

const BetaTextEditorCodeExecutionToolResultErrorParamErrorCodeInvalidToolInput BetaTextEditorCodeExecutionToolResultErrorParamErrorCode = "invalid\_tool\_input"

const BetaTextEditorCodeExecutionToolResultErrorParamErrorCodeUnavailable BetaTextEditorCodeExecutionToolResultErrorParamErrorCode = "unavailable"

const BetaTextEditorCodeExecutionToolResultErrorParamErrorCodeTooManyRequests BetaTextEditorCodeExecutionToolResultErrorParamErrorCode = "too\_many\_requests"

const BetaTextEditorCodeExecutionToolResultErrorParamErrorCodeExecutionTimeExceeded BetaTextEditorCodeExecutionToolResultErrorParamErrorCode = "execution\_time\_exceeded"

const BetaTextEditorCodeExecutionToolResultErrorParamErrorCodeFileNotFound BetaTextEditorCodeExecutionToolResultErrorParamErrorCode = "file\_not\_found"

ErrorMessage string Optional



type BetaTextEditorCodeExecutionViewResultBlock struct { Type: "text\_editor\_code\_execution\_view\_result"; Content; FileType; /\* 3 more \*/ }



Type TextEditorCodeExecutionViewResult

defaulttext\_editor\_code\_execution\_view\_result

Content string



FileType BetaTextEditorCodeExecutionViewResultBlockFileType

One of the following:

const BetaTextEditorCodeExecutionViewResultBlockFileTypeText BetaTextEditorCodeExecutionViewResultBlockFileType = "text"

const BetaTextEditorCodeExecutionViewResultBlockFileTypeImage BetaTextEditorCodeExecutionViewResultBlockFileType = "image"

const BetaTextEditorCodeExecutionViewResultBlockFileTypePDF BetaTextEditorCodeExecutionViewResultBlockFileType = "pdf"

NumLines int64

StartLine int64

TotalLines int64



type BetaTextEditorCodeExecutionViewResultBlockParam struct { Type: "text\_editor\_code\_execution\_view\_result"; Content; FileType; /\* 3 more \*/ }

Type TextEditorCodeExecutionViewResult

Content string



FileType BetaTextEditorCodeExecutionViewResultBlockParamFileType

One of the following:

const BetaTextEditorCodeExecutionViewResultBlockParamFileTypeText BetaTextEditorCodeExecutionViewResultBlockParamFileType = "text"

const BetaTextEditorCodeExecutionViewResultBlockParamFileTypeImage BetaTextEditorCodeExecutionViewResultBlockParamFileType = "image"

const BetaTextEditorCodeExecutionViewResultBlockParamFileTypePDF BetaTextEditorCodeExecutionViewResultBlockParamFileType = "pdf"

NumLines int64 Optional

StartLine int64 Optional

TotalLines int64 Optional



type BetaThinkingBlock struct { Type: "thinking"; Signature; Thinking }



Type Thinking

defaultthinking



Signature string

A value used to verify that this thinking block was generated by Claude when it is passed back to the API.

This is an opaque field and should not be interpreted or parsed. When passing thinking blocks back to the API (required when using tools with extended thinking), pass them back exactly as received, with this field intact.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

Thinking string

The text of Claude's thinking process for this block.



type BetaThinkingBlockBindingParam struct { PrefixMismatchBehavior }

Controls for block binding: what happens when a thinking block this
request sends back fails the conversation check. Every field is optional;
an empty object means every default.



PrefixMismatchBehavior [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

"error" (default) | "drop\_block". What happens when a thinking block in `messages` fails the conversation check (it was created in a different conversation, or the messages before it have changed since). "error" fails the request with a 400 error. "drop\_block" removes the failing blocks and the request proceeds; each removal is reported in `input_transformations`.

One of the following:

const BetaThinkingPrefixMismatchBehaviorError [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "error"

const BetaThinkingPrefixMismatchBehaviorDropBlock [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "drop\_block"



type BetaThinkingBlockParam struct { Type: "thinking"; Signature; Thinking }

Type Thinking



Signature string

The `signature` value of this thinking block, exactly as returned by the API in a previous response. Used to verify that the block was generated by Claude.

Thinking blocks must be passed back unmodified and in their original order; a modified block results in a 400 `invalid_request_error`.

Thinking string

The `thinking` text of this block as returned by the API.



type BetaThinkingConfigAdaptiveParam struct { Type: "adaptive"; BlockBinding; Display }

Type Adaptive



BlockBinding [BetaThinkingBlockBindingParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Controls for block binding: what happens when a thinking block this request sends back fails the conversation check. `null`, absent or an empty object means every default.



PrefixMismatchBehavior [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

"error" (default) | "drop\_block". What happens when a thinking block in `messages` fails the conversation check (it was created in a different conversation, or the messages before it have changed since). "error" fails the request with a 400 error. "drop\_block" removes the failing blocks and the request proceeds; each removal is reported in `input_transformations`.

One of the following:

const BetaThinkingPrefixMismatchBehaviorError [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "error"

const BetaThinkingPrefixMismatchBehaviorDropBlock [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "drop\_block"



Display BetaThinkingConfigAdaptiveDisplay Optional

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

const BetaThinkingConfigAdaptiveDisplaySummarized BetaThinkingConfigAdaptiveDisplay = "summarized"

const BetaThinkingConfigAdaptiveDisplayOmitted BetaThinkingConfigAdaptiveDisplay = "omitted"

const BetaThinkingConfigAdaptiveDisplayUpdates BetaThinkingConfigAdaptiveDisplay = "updates"⁠



type BetaThinkingConfigBetweenToolsParam struct { Type: "between\_tools" }

Type BetweenTools



type BetaThinkingConfigDisabledParam struct { Type: "disabled" }

Type Disabled



type BetaThinkingConfigEnabledParam struct { Type: "enabled"; BudgetTokens; BlockBinding; Display }

Type Enabled



BudgetTokens int64

Determines how many tokens Claude can use for its internal reasoning process. Larger budgets can enable more thorough analysis for complex problems, improving response quality.

Must be ≥1024 and less than `max_tokens`.

See [extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking) for details.

minimum1024



BlockBinding [BetaThinkingBlockBindingParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Controls for block binding: what happens when a thinking block this request sends back fails the conversation check. `null`, absent or an empty object means every default.



PrefixMismatchBehavior [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

"error" (default) | "drop\_block". What happens when a thinking block in `messages` fails the conversation check (it was created in a different conversation, or the messages before it have changed since). "error" fails the request with a 400 error. "drop\_block" removes the failing blocks and the request proceeds; each removal is reported in `input_transformations`.

One of the following:

const BetaThinkingPrefixMismatchBehaviorError [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "error"

const BetaThinkingPrefixMismatchBehaviorDropBlock [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "drop\_block"



Display BetaThinkingConfigEnabledDisplay Optional

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

const BetaThinkingConfigEnabledDisplaySummarized BetaThinkingConfigEnabledDisplay = "summarized"

const BetaThinkingConfigEnabledDisplayOmitted BetaThinkingConfigEnabledDisplay = "omitted"

const BetaThinkingConfigEnabledDisplayUpdates BetaThinkingConfigEnabledDisplay = "updates"⁠



type BetaThinkingConfigParamUnion interface{…}

Configuration for Claude's thinking.

With `{"type": "adaptive"}`, Claude decides when and how much to think. With `{"type": "enabled"}` (manual extended thinking), you set a `budget_tokens` of at least 1,024. Thinking tokens count toward your `max_tokens` limit.

Which `type` values are accepted, and what happens when you omit `thinking`, depend on the model. See [thinking](https://platform.claude.com/docs/en/build-with-claude/thinking) for each model's behavior.

One of the following:



type BetaThinkingConfigEnabledParam struct { Type: "enabled"; BudgetTokens; BlockBinding; Display }



type BetaThinkingConfigDisabledParam struct { Type: "disabled" }

Type Disabled



type BetaThinkingConfigBetweenToolsParam struct { Type: "between\_tools" }

Type BetweenTools



type BetaThinkingConfigAdaptiveParam struct { Type: "adaptive"; BlockBinding; Display }

Type Adaptive



BlockBinding [BetaThinkingBlockBindingParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Controls for block binding: what happens when a thinking block this request sends back fails the conversation check. `null`, absent or an empty object means every default.



PrefixMismatchBehavior [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

"error" (default) | "drop\_block". What happens when a thinking block in `messages` fails the conversation check (it was created in a different conversation, or the messages before it have changed since). "error" fails the request with a 400 error. "drop\_block" removes the failing blocks and the request proceeds; each removal is reported in `input_transformations`.

One of the following:

const BetaThinkingPrefixMismatchBehaviorError [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "error"

const BetaThinkingPrefixMismatchBehaviorDropBlock [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "drop\_block"



Display BetaThinkingConfigAdaptiveDisplay Optional

Controls how thinking content appears in the response. When set to `summarized`, thinking is returned normally. When set to `omitted`, thinking content is redacted but a signature is returned for multi-turn continuity. The default depends on the model; see [Controlling thinking display](https://platform.claude.com/docs/en/build-with-claude/thinking).

One of the following:

const BetaThinkingConfigAdaptiveDisplaySummarized BetaThinkingConfigAdaptiveDisplay = "summarized"

const BetaThinkingConfigAdaptiveDisplayOmitted BetaThinkingConfigAdaptiveDisplay = "omitted"

const BetaThinkingConfigAdaptiveDisplayUpdates BetaThinkingConfigAdaptiveDisplay = "updates"⁠



type BetaThinkingDelta struct { Type: "thinking\_delta"; EstimatedTokens; Thinking }



Type ThinkingDelta

defaultthinking\_delta

EstimatedTokens int64⁠

Per-frame increment of a coarse, running estimate of the tokens this thinking block has produced so far. Present whenever the `thinking-token-count-2026-05-13` beta is set; `null` unless `thinking.display` resolves to `"omitted"` and a count is due this frame. Sum the increments across `thinking_delta` frames on this block for a progress indicator. Each increment is a non-negative multiple of a fixed quantum and the cadence is rate-limited, so this is a deliberately lossy display hint, not a billable count; `usage.output_tokens` remains authoritative.

Thinking string

The incremental `thinking` text for this content block. Concatenate the `thinking` values of successive `thinking_delta` events to assemble the block's full `thinking` value.



type BetaThinkingDroppedInputTransformation struct { Type: "thinking\_dropped"; Path; Reason }



Type ThinkingDropped

Always `thinking_dropped` for this entry type.

defaultthinking\_dropped

Path string

Where the removed block was in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



Reason BetaThinkingDroppedInputTransformationReason

Which binding check removed the block: `model_binding_mismatch` — it was
created by a model whose reasoning the requested model may not read;
`prefix_binding_mismatch` — the conversation before it differs from the
conversation it was created in (the rest of that turn's consecutive thinking
blocks are removed with it, each with this reason);
`organization_binding_mismatch` — it was created under a different
organization (an Anthropic organization, AWS account or Google Cloud project)
and this organization is not one of its additional organizations;
`end_user_binding_mismatch` — it was created for a different end user, or
was removed by the consumer-organization binding. A block that would fail
several checks reports one reason, in this order of precedence:
`organization_binding_mismatch`, `end_user_binding_mismatch`,
`model_binding_mismatch`, `prefix_binding_mismatch`.

One of the following:

const BetaThinkingDroppedInputTransformationReasonModelBindingMismatch BetaThinkingDroppedInputTransformationReason = "model\_binding\_mismatch"

const BetaThinkingDroppedInputTransformationReasonPrefixBindingMismatch BetaThinkingDroppedInputTransformationReason = "prefix\_binding\_mismatch"

const BetaThinkingDroppedInputTransformationReasonOrganizationBindingMismatch BetaThinkingDroppedInputTransformationReason = "organization\_binding\_mismatch"

const BetaThinkingDroppedInputTransformationReasonEndUserBindingMismatch BetaThinkingDroppedInputTransformationReason = "end\_user\_binding\_mismatch"



type BetaThinkingMismatchAllowedInputTransformation struct { Type: "thinking\_mismatch\_allowed"; Path; Reason }



Type ThinkingMismatchAllowed

Always `thinking_mismatch_allowed` for this entry type.

defaultthinking\_mismatch\_allowed

Path string

Where the block is in your request, as `messages.{i}.content.{j}`:
`i` indexes the `messages` array you sent and `j` that message's `content`
array — the same form error messages use.



Reason BetaThinkingMismatchAllowedInputTransformationReason

Which binding check the block failed; the block was shown to the model all
the same. Always `prefix_binding_mismatch` today — the conversation before
the block differs from the conversation it was created in, or the block
carries no record of one on a model that requires it. Were the check
enforced for this request, the block would have been removed or the request
rejected (`thinking.block_binding.prefix_mismatch_behavior`). A removal also
takes the rest of that turn's consecutive thinking blocks, whereas here each
block is checked on its own, so `thinking_mismatch_allowed` entries are a
lower bound on what enforcement would remove.

One of the following:

const BetaThinkingMismatchAllowedInputTransformationReasonModelBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "model\_binding\_mismatch"

const BetaThinkingMismatchAllowedInputTransformationReasonPrefixBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "prefix\_binding\_mismatch"

const BetaThinkingMismatchAllowedInputTransformationReasonOrganizationBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "organization\_binding\_mismatch"

const BetaThinkingMismatchAllowedInputTransformationReasonEndUserBindingMismatch BetaThinkingMismatchAllowedInputTransformationReason = "end\_user\_binding\_mismatch"



type BetaThinkingPrefixMismatchBehavior string

What happens when a thinking block in `messages` fails the conversation
check: it was created in a different conversation, or the messages before
it have changed since. `"error"` (the default) fails the request with a
400 error. `"drop_block"` removes the failing blocks and the request
proceeds; the model no longer sees the dropped reasoning.

One of the following:

const BetaThinkingPrefixMismatchBehaviorError [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "error"

const BetaThinkingPrefixMismatchBehaviorDropBlock [BetaThinkingPrefixMismatchBehavior](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "drop\_block"



type BetaThinkingTurnsParam struct { Type: "thinking\_turns"; Value }

Type ThinkingTurns



Value int64

minimum1



type BetaTokenTaskBudgetParam struct { Type: "tokens"; Total; Remaining }

User-configurable total token budget across contexts.

Type Tokens

The budget type. Currently only 'tokens' is supported.



Total int64

Total token budget across all contexts in the session.

minimum1024



Remaining int64 Optional

Remaining tokens in the budget. Use this to track usage across contexts when implementing compaction client-side. Defaults to total if not provided.

minimum0



type BetaToolParam struct { Type: "custom"; InputSchema; Name; /\* 7 more \*/ }

Type BetaToolType Optional



InputSchema BetaToolInputSchemaParam

[JSON schema](https://json-schema.org/draft/2020-12) for this tool's input.

This defines the shape of the `input` that your tool accepts and that the model will produce.

Type Object

Properties map[string]any Optional

Required []string Optional



Name string

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.

minLength1

maxLength128

pattern^[a-zA-Z0-9\_-]{1,128}$



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



Description string Optional

Description of what this tool does.

Tool descriptions should be as detailed as possible. The more information that the model has about what the tool is and how to use it, the better it will perform. You can use natural language descriptions to reinforce important aspects of the tool input JSON schema.

EagerInputStreaming bool Optional

Enable eager input streaming for this tool. When true, tool input parameters will be streamed incrementally as they are generated, and types will be inferred on-the-fly rather than buffering the full JSON output. When false, streaming is disabled for this tool even if the fine-grained-tool-streaming beta is active. When null (default), uses the default behavior based on beta headers.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolBash20241022 struct { Type: "bash\_20241022"; Name; AllowedCallers; /\* 4 more \*/ }

Type Bash20241022



Name Bash

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolBash20250124 struct { Type: "bash\_20250124"; Name; AllowedCallers; /\* 4 more \*/ }

Type Bash20250124



Name Bash

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolChangeMCPToolReferenceParam struct { Type: "mcp\_tool\_reference"; Name; ServerName }

Reference to a single MCP tool by its server and remote name; the
same `server_name`/`name` pair `mcp_tool_use` carries.

Type MCPToolReference

Name string

ServerName string



type BetaToolChangeMCPToolsetReferenceParam struct { Type: "mcp\_toolset\_reference"; ServerName }

Reference to every tool in the named MCP server's toolset.

Type MCPToolsetReference

ServerName string



type BetaToolChangeToolDefinition struct { Type: "tool\_definition"; Definition }

A tool defined by value, as a `compaction` block's `tool_changes` entry
reports it: `definition` is the tool's definition as it was sent, in the
form of a `tools` entry, without `cache_control`. Send it back unchanged
with the block.



Type ToolDefinition

defaulttool\_definition



Definition [BetaResponseToolUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



type BetaResponseTool struct { Type: "custom"; InputSchema; Name; /\* 6 more \*/ }

A custom tool definition, as sent.



type BetaToolBash20241022 struct { Type: "bash\_20241022"; Name; AllowedCallers; /\* 4 more \*/ }⁠



type BetaToolBash20250124 struct { Type: "bash\_20250124"; Name; AllowedCallers; /\* 4 more \*/ }



type BetaCodeExecutionTool20250522 struct { Type: "code\_execution\_20250522"; Name; AllowedCallers; /\* 3 more \*/ }



type BetaCodeExecutionTool20250825 struct { Type: "code\_execution\_20250825"; Name; AllowedCallers; /\* 3 more \*/ }



type BetaCodeExecutionTool20260120 struct { Type: "code\_execution\_20260120"; Name; AllowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).



type BetaCodeExecutionTool20260521 struct { Type: "code\_execution\_20260521"; Name; AllowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence.



type BetaBrowserToolset20260801 struct { Type: "browser\_toolset\_20260801"; CacheControl; Configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

Type BrowserToolset20260801



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Configs [BetaBrowserToolsetConfigs](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



type BetaToolComputerUse20241022 struct { Type: "computer\_20241022"; DisplayHeightPx; DisplayWidthPx; /\* 7 more \*/ }⁠



type BetaMemoryTool20250818 struct { Type: "memory\_20250818"; Name; AllowedCallers; /\* 4 more \*/ }



type BetaToolComputerUse20250124 struct { Type: "computer\_20250124"; DisplayHeightPx; DisplayWidthPx; /\* 7 more \*/ }⁠



type BetaToolTextEditor20241022 struct { Type: "text\_editor\_20241022"; Name; AllowedCallers; /\* 4 more \*/ }⁠



type BetaToolComputerUse20251124 struct { Type: "computer\_20251124"; DisplayHeightPx; DisplayWidthPx; /\* 8 more \*/ }⁠



type BetaComputerToolset20260801 struct { Type: "computer\_toolset\_20260801"; CacheControl; Configs }

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.

Type ComputerToolset20260801



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Configs [BetaComputerToolsetConfigs](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



type BetaToolTextEditor20250124 struct { Type: "text\_editor\_20250124"; Name; AllowedCallers; /\* 4 more \*/ }



type BetaToolTextEditor20250429 struct { Type: "text\_editor\_20250429"; Name; AllowedCallers; /\* 4 more \*/ }



type BetaToolTextEditor20250728 struct { Type: "text\_editor\_20250728"; Name; AllowedCallers; /\* 5 more \*/ }



type BetaWebSearchTool20250305 struct { Type: "web\_search\_20250305"; Name; AllowedCallers; /\* 7 more \*/ }



type BetaWebFetchTool20250910 struct { Type: "web\_fetch\_20250910"; Name; AllowedCallers; /\* 9 more \*/ }



type BetaWebSearchTool20260209 struct { Type: "web\_search\_20260209"; Name; AllowedCallers; /\* 7 more \*/ }



type BetaWebFetchTool20260209 struct { Type: "web\_fetch\_20260209"; Name; AllowedCallers; /\* 9 more \*/ }



type BetaWebFetchTool20260309 struct { Type: "web\_fetch\_20260309"; Name; AllowedCallers; /\* 10 more \*/ }

Web fetch tool with use\_cache parameter for bypassing cached content.



type BetaWebSearchTool20260318 struct { Type: "web\_search\_20260318"; Name; AllowedCallers; /\* 8 more \*/ }



type BetaWebFetchTool20260318 struct { Type: "web\_fetch\_20260318"; Name; AllowedCallers; /\* 11 more \*/ }



type BetaAdvisorTool20260301 struct { Type: "advisor\_20260301"; Model; Name; /\* 7 more \*/ }⁠



type BetaToolSearchToolBm25\_20251119 struct { Type; Name; AllowedCallers; /\* 3 more \*/ }



type BetaToolSearchToolRegex20251119 struct { Type; Name; AllowedCallers; /\* 3 more \*/ }



type BetaMCPToolset struct { Type: "mcp\_toolset"; MCPServerName; CacheControl; /\* 3 more \*/ }⁠

Configuration for a group of tools from an MCP server.

Allows configuring enabled status and defer\_loading for all tools
from an MCP server, with optional per-tool overrides.



type BetaToolChangeToolDefinitionParam struct { Type: "tool\_definition"; Definition }

A tool defined by value: `definition` is a `tools` entry (any kind
`tools` accepts, an MCP toolset included). An `mcp_toolset` given here
also requires the `mcp-client-2026-09-15` beta.

Type ToolDefinition



Definition [BetaToolUnionParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



type BetaToolParam struct { Type: "custom"; InputSchema; Name; /\* 7 more \*/ }



type BetaToolBash20241022 struct { Type: "bash\_20241022"; Name; AllowedCallers; /\* 4 more \*/ }⁠



type BetaToolBash20250124 struct { Type: "bash\_20250124"; Name; AllowedCallers; /\* 4 more \*/ }



type BetaCodeExecutionTool20250522 struct { Type: "code\_execution\_20250522"; Name; AllowedCallers; /\* 3 more \*/ }



type BetaCodeExecutionTool20250825 struct { Type: "code\_execution\_20250825"; Name; AllowedCallers; /\* 3 more \*/ }



type BetaCodeExecutionTool20260120 struct { Type: "code\_execution\_20260120"; Name; AllowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).



type BetaCodeExecutionTool20260521 struct { Type: "code\_execution\_20260521"; Name; AllowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence.



type BetaBrowserToolset20260801 struct { Type: "browser\_toolset\_20260801"; CacheControl; Configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

Type BrowserToolset20260801



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Configs [BetaBrowserToolsetConfigs](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



type BetaToolComputerUse20241022 struct { Type: "computer\_20241022"; DisplayHeightPx; DisplayWidthPx; /\* 7 more \*/ }⁠



type BetaMemoryTool20250818 struct { Type: "memory\_20250818"; Name; AllowedCallers; /\* 4 more \*/ }



type BetaToolComputerUse20250124 struct { Type: "computer\_20250124"; DisplayHeightPx; DisplayWidthPx; /\* 7 more \*/ }⁠



type BetaToolTextEditor20241022 struct { Type: "text\_editor\_20241022"; Name; AllowedCallers; /\* 4 more \*/ }⁠



type BetaToolComputerUse20251124 struct { Type: "computer\_20251124"; DisplayHeightPx; DisplayWidthPx; /\* 8 more \*/ }⁠



type BetaComputerToolset20260801 struct { Type: "computer\_toolset\_20260801"; CacheControl; Configs }

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.

Type ComputerToolset20260801



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Configs [BetaComputerToolsetConfigs](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



type BetaToolTextEditor20250124 struct { Type: "text\_editor\_20250124"; Name; AllowedCallers; /\* 4 more \*/ }



type BetaToolTextEditor20250429 struct { Type: "text\_editor\_20250429"; Name; AllowedCallers; /\* 4 more \*/ }



type BetaToolTextEditor20250728 struct { Type: "text\_editor\_20250728"; Name; AllowedCallers; /\* 5 more \*/ }



type BetaWebSearchTool20250305 struct { Type: "web\_search\_20250305"; Name; AllowedCallers; /\* 7 more \*/ }



type BetaWebFetchTool20250910 struct { Type: "web\_fetch\_20250910"; Name; AllowedCallers; /\* 9 more \*/ }



type BetaWebSearchTool20260209 struct { Type: "web\_search\_20260209"; Name; AllowedCallers; /\* 7 more \*/ }



type BetaWebFetchTool20260209 struct { Type: "web\_fetch\_20260209"; Name; AllowedCallers; /\* 9 more \*/ }



type BetaWebFetchTool20260309 struct { Type: "web\_fetch\_20260309"; Name; AllowedCallers; /\* 10 more \*/ }

Web fetch tool with use\_cache parameter for bypassing cached content.



type BetaWebSearchTool20260318 struct { Type: "web\_search\_20260318"; Name; AllowedCallers; /\* 8 more \*/ }



type BetaWebFetchTool20260318 struct { Type: "web\_fetch\_20260318"; Name; AllowedCallers; /\* 11 more \*/ }



type BetaAdvisorTool20260301 struct { Type: "advisor\_20260301"; Model; Name; /\* 7 more \*/ }⁠



type BetaToolSearchToolBm25\_20251119 struct { Type; Name; AllowedCallers; /\* 3 more \*/ }



type BetaToolSearchToolRegex20251119 struct { Type; Name; AllowedCallers; /\* 3 more \*/ }



type BetaMCPToolset struct { Type: "mcp\_toolset"; MCPServerName; CacheControl; /\* 3 more \*/ }⁠

Configuration for a group of tools from an MCP server.

Allows configuring enabled status and defer\_loading for all tools
from an MCP server, with optional per-tool overrides.



type BetaToolChangeToolReferenceParam struct { Type: "tool\_reference"; Name }

Reference to a single tool, by the name the model uses to call it: a
tool declared in `tools` or defined by an earlier `tool_addition`
block. Does not accept the composed `{server}_{name}` form the server
assigns to MCP-resolved tools; use `mcp_tool_reference` or
`mcp_toolset_reference` for those.

Type ToolReference



Name string

pattern^[a-zA-Z0-9\_-]{1,128}$



type BetaToolChoiceUnionParam interface{…}

How the model should use the provided tools. The model can use a specific tool, any available tool, decide by itself, or not use tools at all.

One of the following:



type BetaToolChoiceAutoParam struct { Type: "auto"; DisableParallelToolUse }

The model will automatically decide whether to use tools.

Type Auto



DisableParallelToolUse bool Optional

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output at most one tool use.



type BetaToolChoiceAnyParam struct { Type: "any"; DisableParallelToolUse }

The model will use any available tools.

Type Any



DisableParallelToolUse bool Optional

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



type BetaToolChoiceToolParam struct { Type: "tool"; Name; DisableParallelToolUse }

The model will use the specified tool with `tool_choice.name`.

Type Tool

Name string

The name of the tool to use.



DisableParallelToolUse bool Optional

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



type BetaToolChoiceNoneParam struct { Type: "none" }

The model will not be allowed to use tools.

Type None



type BetaToolChoiceAnyParam struct { Type: "any"; DisableParallelToolUse }

The model will use any available tools.

Type Any



DisableParallelToolUse bool Optional

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



type BetaToolChoiceAutoParam struct { Type: "auto"; DisableParallelToolUse }

The model will automatically decide whether to use tools.

Type Auto



DisableParallelToolUse bool Optional

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output at most one tool use.



type BetaToolChoiceNoneParam struct { Type: "none" }

The model will not be allowed to use tools.

Type None



type BetaToolChoiceToolParam struct { Type: "tool"; Name; DisableParallelToolUse }

The model will use the specified tool with `tool_choice.name`.

Type Tool

Name string

The name of the tool to use.



DisableParallelToolUse bool Optional

Whether to disable parallel tool use.

Defaults to `false`. If set to `true`, the model will output exactly one tool use.



type BetaToolComputerUse20241022 struct { Type: "computer\_20241022"; DisplayHeightPx; DisplayWidthPx; /\* 7 more \*/ }

Type Computer20241022



DisplayHeightPx int64

The height of the display in pixels.

minimum1



DisplayWidthPx int64

The width of the display in pixels.

minimum1



Name Computer

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



DisplayNumber int64 Optional

The X11 display number (e.g. 0, 1) for the display.

minimum0

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolComputerUse20250124 struct { Type: "computer\_20250124"; DisplayHeightPx; DisplayWidthPx; /\* 7 more \*/ }

Type Computer20250124



DisplayHeightPx int64

The height of the display in pixels.

minimum1



DisplayWidthPx int64

The width of the display in pixels.

minimum1



Name Computer

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



DisplayNumber int64 Optional

The X11 display number (e.g. 0, 1) for the display.

minimum0

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolComputerUse20251124 struct { Type: "computer\_20251124"; DisplayHeightPx; DisplayWidthPx; /\* 8 more \*/ }

Type Computer20251124



DisplayHeightPx int64

The height of the display in pixels.

minimum1



DisplayWidthPx int64

The width of the display in pixels.

minimum1



Name Computer

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



DisplayNumber int64 Optional

The X11 display number (e.g. 0, 1) for the display.

minimum0

EnableZoom bool Optional

Whether to enable an action to take a zoomed-in screenshot of the screen.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolReferenceBlock struct { Type: "tool\_reference"; ToolName }



Type ToolReference

defaulttool\_reference



ToolName string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



type BetaToolReferenceBlockParam struct { Type: "tool\_reference"; ToolName; CacheControl }

Tool reference block that can be included in tool\_result content.

Type ToolReference



ToolName string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaToolResultBlockParam struct { Type: "tool\_result"; ToolUseID; CacheControl; /\* 3 more \*/ }

Type ToolResult



ToolUseID string

pattern^[a-zA-Z0-9\_-]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Content []BetaToolResultBlockParamContentUnion Optional

One of the following:



[]BetaToolResultBlockParamContentUnion

One of the following:



type BetaTextBlockParam struct { Type: "text"; Text; CacheControl; Citations }



type BetaImageBlockParam struct { Type: "image"; Source; CacheControl; Transformations }



type BetaSearchResultBlockParam struct { Type: "search\_result"; Content; Source; /\* 3 more \*/ }



type BetaRequestDocumentBlockParam struct { Type: "document"; Source; CacheControl; /\* 3 more \*/ }



type BetaToolReferenceBlockParam struct { Type: "tool\_reference"; ToolName; CacheControl }

Tool reference block that can be included in tool\_result content.

Type ToolReference



ToolName string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaBrowserStateBlockParam struct { Type: "browser\_state"; Tabs; CacheControl; StateChanges }

The caller's browser state after a browser toolset member call —
the full inventory of open tabs, which tab is active, and any side
effects (tabs opened, download state changes) the call produced.

At most one per `tool_result`, only on a non-error result answering a
browser toolset member `tool_use`. The server renders the
model-visible text from it; the model never sees the raw fields.

IsError bool Optional



ToolsetName string Optional

For a toolset member tool\_result, the toolset family of the paired tool\_use.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



type BetaToolSearchToolBm25\_20251119 struct { Type; Name; AllowedCallers; /\* 3 more \*/ }



Type BetaToolSearchToolBm25\_20251119Type

One of the following:

const BetaToolSearchToolBm25\_20251119TypeToolSearchToolBm25\_20251119 BetaToolSearchToolBm25\_20251119Type = "tool\_search\_tool\_bm25\_20251119"

const BetaToolSearchToolBm25\_20251119TypeToolSearchToolBm25 BetaToolSearchToolBm25\_20251119Type = "tool\_search\_tool\_bm25"



Name ToolSearchToolBm25

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolSearchToolRegex20251119 struct { Type; Name; AllowedCallers; /\* 3 more \*/ }



Type BetaToolSearchToolRegex20251119Type

One of the following:

const BetaToolSearchToolRegex20251119TypeToolSearchToolRegex20251119 BetaToolSearchToolRegex20251119Type = "tool\_search\_tool\_regex\_20251119"

const BetaToolSearchToolRegex20251119TypeToolSearchToolRegex BetaToolSearchToolRegex20251119Type = "tool\_search\_tool\_regex"



Name ToolSearchToolRegex

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolSearchToolResultBlock struct { Type: "tool\_search\_tool\_result"; Content; ToolUseID }



Type ToolSearchToolResult

defaulttool\_search\_tool\_result



Content BetaToolSearchToolResultBlockContentUnion

One of the following:



type BetaToolSearchToolResultError struct { Type: "tool\_search\_tool\_result\_error"; ErrorCode; ErrorMessage }



Type ToolSearchToolResultError

defaulttool\_search\_tool\_result\_error



ErrorCode BetaToolSearchToolResultErrorErrorCode

One of the following:

const BetaToolSearchToolResultErrorErrorCodeInvalidToolInput BetaToolSearchToolResultErrorErrorCode = "invalid\_tool\_input"

const BetaToolSearchToolResultErrorErrorCodeUnavailable BetaToolSearchToolResultErrorErrorCode = "unavailable"

const BetaToolSearchToolResultErrorErrorCodeTooManyRequests BetaToolSearchToolResultErrorErrorCode = "too\_many\_requests"

const BetaToolSearchToolResultErrorErrorCodeExecutionTimeExceeded BetaToolSearchToolResultErrorErrorCode = "execution\_time\_exceeded"

ErrorMessage string



type BetaToolSearchToolSearchResultBlock struct { Type: "tool\_search\_tool\_search\_result"; ToolReferences }



Type ToolSearchToolSearchResult

defaulttool\_search\_tool\_search\_result



ToolReferences [][BetaToolReferenceBlock](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



Type ToolReference

defaulttool\_reference



ToolName string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaToolSearchToolResultBlockParam struct { Type: "tool\_search\_tool\_result"; Content; ToolUseID; CacheControl }

Type ToolSearchToolResult



Content BetaToolSearchToolResultBlockParamContentUnion

One of the following:



type BetaToolSearchToolResultErrorParam struct { Type: "tool\_search\_tool\_result\_error"; ErrorCode; ErrorMessage }

Type ToolSearchToolResultError



ErrorCode BetaToolSearchToolResultErrorParamErrorCode

One of the following:

const BetaToolSearchToolResultErrorParamErrorCodeInvalidToolInput BetaToolSearchToolResultErrorParamErrorCode = "invalid\_tool\_input"

const BetaToolSearchToolResultErrorParamErrorCodeUnavailable BetaToolSearchToolResultErrorParamErrorCode = "unavailable"

const BetaToolSearchToolResultErrorParamErrorCodeTooManyRequests BetaToolSearchToolResultErrorParamErrorCode = "too\_many\_requests"

const BetaToolSearchToolResultErrorParamErrorCodeExecutionTimeExceeded BetaToolSearchToolResultErrorParamErrorCode = "execution\_time\_exceeded"

ErrorMessage string Optional



type BetaToolSearchToolSearchResultBlockParam struct { Type: "tool\_search\_tool\_search\_result"; ToolReferences }

Type ToolSearchToolSearchResult



ToolReferences [][BetaToolReferenceBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type ToolReference



ToolName string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaToolSearchToolResultError struct { Type: "tool\_search\_tool\_result\_error"; ErrorCode; ErrorMessage }



Type ToolSearchToolResultError

defaulttool\_search\_tool\_result\_error



ErrorCode BetaToolSearchToolResultErrorErrorCode

One of the following:

const BetaToolSearchToolResultErrorErrorCodeInvalidToolInput BetaToolSearchToolResultErrorErrorCode = "invalid\_tool\_input"

const BetaToolSearchToolResultErrorErrorCodeUnavailable BetaToolSearchToolResultErrorErrorCode = "unavailable"

const BetaToolSearchToolResultErrorErrorCodeTooManyRequests BetaToolSearchToolResultErrorErrorCode = "too\_many\_requests"

const BetaToolSearchToolResultErrorErrorCodeExecutionTimeExceeded BetaToolSearchToolResultErrorErrorCode = "execution\_time\_exceeded"

ErrorMessage string



type BetaToolSearchToolResultErrorParam struct { Type: "tool\_search\_tool\_result\_error"; ErrorCode; ErrorMessage }

Type ToolSearchToolResultError



ErrorCode BetaToolSearchToolResultErrorParamErrorCode

One of the following:

const BetaToolSearchToolResultErrorParamErrorCodeInvalidToolInput BetaToolSearchToolResultErrorParamErrorCode = "invalid\_tool\_input"

const BetaToolSearchToolResultErrorParamErrorCodeUnavailable BetaToolSearchToolResultErrorParamErrorCode = "unavailable"

const BetaToolSearchToolResultErrorParamErrorCodeTooManyRequests BetaToolSearchToolResultErrorParamErrorCode = "too\_many\_requests"

const BetaToolSearchToolResultErrorParamErrorCodeExecutionTimeExceeded BetaToolSearchToolResultErrorParamErrorCode = "execution\_time\_exceeded"

ErrorMessage string Optional



type BetaToolSearchToolSearchResultBlock struct { Type: "tool\_search\_tool\_search\_result"; ToolReferences }



Type ToolSearchToolSearchResult

defaulttool\_search\_tool\_search\_result



ToolReferences [][BetaToolReferenceBlock](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



Type ToolReference

defaulttool\_reference



ToolName string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



type BetaToolSearchToolSearchResultBlockParam struct { Type: "tool\_search\_tool\_search\_result"; ToolReferences }

Type ToolSearchToolSearchResult



ToolReferences [][BetaToolReferenceBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type ToolReference



ToolName string

minLength1

maxLength256

pattern^[a-zA-Z0-9\_-]{1,256}$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



type BetaToolTextEditor20241022 struct { Type: "text\_editor\_20241022"; Name; AllowedCallers; /\* 4 more \*/ }

Type TextEditor20241022



Name StrReplaceEditor

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolTextEditor20250124 struct { Type: "text\_editor\_20250124"; Name; AllowedCallers; /\* 4 more \*/ }

Type TextEditor20250124



Name StrReplaceEditor

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolTextEditor20250429 struct { Type: "text\_editor\_20250429"; Name; AllowedCallers; /\* 4 more \*/ }

Type TextEditor20250429



Name StrReplaceBasedEditTool

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

InputExamples []map[string]any Optional

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolTextEditor20250728 struct { Type: "text\_editor\_20250728"; Name; AllowedCallers; /\* 5 more \*/ }

Type TextEditor20250728



Name StrReplaceBasedEditTool

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.

InputExamples []map[string]any Optional



MaxCharacters int64 Optional

Maximum number of characters to display when viewing a file. If not specified, defaults to displaying the full file.

minimum1

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



type BetaToolUnionParam interface{…}

One of the following:



type BetaToolParam struct { Type: "custom"; InputSchema; Name; /\* 7 more \*/ }



type BetaToolBash20241022 struct { Type: "bash\_20241022"; Name; AllowedCallers; /\* 4 more \*/ }⁠



type BetaToolBash20250124 struct { Type: "bash\_20250124"; Name; AllowedCallers; /\* 4 more \*/ }



type BetaCodeExecutionTool20250522 struct { Type: "code\_execution\_20250522"; Name; AllowedCallers; /\* 3 more \*/ }



type BetaCodeExecutionTool20250825 struct { Type: "code\_execution\_20250825"; Name; AllowedCallers; /\* 3 more \*/ }



type BetaCodeExecutionTool20260120 struct { Type: "code\_execution\_20260120"; Name; AllowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence (daemon mode + gVisor checkpoint).



type BetaCodeExecutionTool20260521 struct { Type: "code\_execution\_20260521"; Name; AllowedCallers; /\* 3 more \*/ }

Code execution tool with REPL state persistence.



type BetaBrowserToolset20260801 struct { Type: "browser\_toolset\_20260801"; CacheControl; Configs }

The browser toolset: a single `tools[]` entry (carrying no
`name`) that declares the browser tool family. The model is served
the family's tool with any members disabled via `configs` removed
from its schema.

Type BrowserToolset20260801



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Configs [BetaBrowserToolsetConfigs](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



type BetaToolComputerUse20241022 struct { Type: "computer\_20241022"; DisplayHeightPx; DisplayWidthPx; /\* 7 more \*/ }⁠



type BetaMemoryTool20250818 struct { Type: "memory\_20250818"; Name; AllowedCallers; /\* 4 more \*/ }



type BetaToolComputerUse20250124 struct { Type: "computer\_20250124"; DisplayHeightPx; DisplayWidthPx; /\* 7 more \*/ }⁠



type BetaToolTextEditor20241022 struct { Type: "text\_editor\_20241022"; Name; AllowedCallers; /\* 4 more \*/ }⁠



type BetaToolComputerUse20251124 struct { Type: "computer\_20251124"; DisplayHeightPx; DisplayWidthPx; /\* 8 more \*/ }⁠



type BetaComputerToolset20260801 struct { Type: "computer\_toolset\_20260801"; CacheControl; Configs }

The computer toolset: a single `tools[]` entry (carrying no
`name`) that declares the computer tool family. The model is
served the family's tool with any members disabled via `configs`
removed from its schema. Every member is enabled by default, zoom
included. The single-tool options `display_number` and
`enable_zoom` are not fields of a toolset entry — it carries only
`type`, `configs`, and `cache_control`; zoom is controlled
via `configs.zoom.enabled`.

Type ComputerToolset20260801



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Configs [BetaComputerToolsetConfigs](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Sparse per-member overrides, keyed by member name. Absent, null, and {} are equivalent; a member's defaults apply wherever its key is absent.



type BetaToolTextEditor20250124 struct { Type: "text\_editor\_20250124"; Name; AllowedCallers; /\* 4 more \*/ }



type BetaToolTextEditor20250429 struct { Type: "text\_editor\_20250429"; Name; AllowedCallers; /\* 4 more \*/ }



type BetaToolTextEditor20250728 struct { Type: "text\_editor\_20250728"; Name; AllowedCallers; /\* 5 more \*/ }



type BetaWebSearchTool20250305 struct { Type: "web\_search\_20250305"; Name; AllowedCallers; /\* 7 more \*/ }



type BetaWebFetchTool20250910 struct { Type: "web\_fetch\_20250910"; Name; AllowedCallers; /\* 9 more \*/ }



type BetaWebSearchTool20260209 struct { Type: "web\_search\_20260209"; Name; AllowedCallers; /\* 7 more \*/ }



type BetaWebFetchTool20260209 struct { Type: "web\_fetch\_20260209"; Name; AllowedCallers; /\* 9 more \*/ }



type BetaWebFetchTool20260309 struct { Type: "web\_fetch\_20260309"; Name; AllowedCallers; /\* 10 more \*/ }

Web fetch tool with use\_cache parameter for bypassing cached content.



type BetaWebSearchTool20260318 struct { Type: "web\_search\_20260318"; Name; AllowedCallers; /\* 8 more \*/ }



type BetaWebFetchTool20260318 struct { Type: "web\_fetch\_20260318"; Name; AllowedCallers; /\* 11 more \*/ }



type BetaAdvisorTool20260301 struct { Type: "advisor\_20260301"; Model; Name; /\* 7 more \*/ }⁠



type BetaToolSearchToolBm25\_20251119 struct { Type; Name; AllowedCallers; /\* 3 more \*/ }



type BetaToolSearchToolRegex20251119 struct { Type; Name; AllowedCallers; /\* 3 more \*/ }



type BetaMCPToolset struct { Type: "mcp\_toolset"; MCPServerName; CacheControl; /\* 3 more \*/ }⁠

Configuration for a group of tools from an MCP server.

Allows configuring enabled status and defer\_loading for all tools
from an MCP server, with optional per-tool overrides.



type BetaToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$

Input map[string]any



Name string

minLength1



Caller BetaToolUseBlockCallerUnion Optional

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ToolsetName string Optional

For a toolset member tool\_use, the toolset family.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



type BetaToolUseBlockParam struct { Type: "tool\_use"; ID; Input; /\* 4 more \*/ }

Type ToolUse



ID string

pattern^[a-zA-Z0-9\_-]+$

Input map[string]any



Name string

minLength1

maxLength200



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Caller BetaToolUseBlockParamCallerUnion Optional

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ToolsetName string Optional

For a toolset member tool\_use, the toolset family this member belongs to.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



type BetaToolUseCallerUnion interface{…}

Which party invoked the tool call: the model directly, or a server tool on its behalf.

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaToolUsesKeepParam struct { Type: "tool\_uses"; Value }

Type ToolUses



Value int64

minimum0



type BetaToolUsesTriggerParam struct { Type: "tool\_uses"; Value }

Type ToolUses



Value int64

minimum1



type BetaToolsetToolUseBlockUnion interface{…}

One of the following:



type BetaBrowserToolUseBlockUnion interface{…}

One of the following:



type BetaBrowserNavigateToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserListTabsToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserNewTabToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserSwitchTabToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserCloseTabToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserReadPageToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserGetPageTextToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserReadConsoleToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserReadNetworkToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserFindToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserFormInputToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserFileUploadToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserScrollToToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserScreenshotToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserZoomToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserLeftClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserRightClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserMiddleClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserDoubleClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserTripleClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserHoverToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserLeftClickDragToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserLeftMouseDownToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserLeftMouseUpToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserMouseMoveToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserScrollToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserTypeToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserKeyToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserHoldKeyToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserWaitToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaBrowserJavascriptExecToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerToolUseBlockUnion interface{…}

One of the following:



type BetaComputerKeyToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerHoldKeyToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerTypeToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerCursorPositionToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerMouseMoveToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerLeftMouseDownToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerLeftMouseUpToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerLeftClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerLeftClickDragToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerRightClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerMiddleClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerDoubleClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerTripleClickToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerScrollToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerWaitToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerScreenshotToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaComputerZoomToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



type BetaToolUseBlock struct { Type: "tool\_use"; ID; Input; /\* 3 more \*/ }



Type ToolUse

defaulttool\_use



ID string

pattern^[a-zA-Z0-9\_-]+$

Input map[string]any



Name string

minLength1



Caller BetaToolUseBlockCallerUnion Optional

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



ToolsetName string Optional

For a toolset member tool\_use, the toolset family.

minLength1

maxLength64

pattern^[a-zA-Z0-9\_-]+$



type BetaURLImageSourceParam struct { Type: "url"; URL }

Type URL

URL string



type BetaURLPDFSourceParam struct { Type: "url"; URL }

Type URL

URL string



type BetaUsage struct { CacheCreation; CacheCreationInputTokens; CacheReadInputTokens; /\* 9 more \*/ }



CacheCreation [BetaCacheCreation](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Breakdown of cached tokens by TTL



Ephemeral1hInputTokens int64

The number of input tokens used to create the 1 hour cache entry.

default0

minimum0



Ephemeral5mInputTokens int64

The number of input tokens used to create the 5 minute cache entry.

default0

minimum0



CacheCreationInputTokens int64

The number of input tokens used to create the cache entry.

minimum0



CacheReadInputTokens int64

The number of input tokens read from the cache.

minimum0



FallbackCredit [BetaFallbackCreditUsage](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)⁠

Outcome of the `fallback_credit_token` presented on this request.

Present on every response to a non-batch request that carried a
`fallback_credit_token`, in either redemption mode; absent otherwise (batch
items accept and ignore the token and carry no outcome object).



Status BetaFallbackCreditUsageStatusUnion

Whether the fallback-credit reprice was applied to this response's billing.

A union discriminated on `type`. `redeemed`: the retry is billed as if
the conversation had been on the retry model all along — including when the
resulting shift is zero because there was nothing to move. `not_applied`:
no reprice was applied; the arm's `reason` says why.

One of the following:



type BetaFallbackCreditRedeemed struct { Type: "redeemed" }

The reprice was applied: the retry is billed as if the conversation
had been on the retry model all along.



Type Redeemed

defaultredeemed



type BetaFallbackCreditNotApplied struct { Type: "not\_applied"; Reason; RemoveToRedeem }

No reprice was applied; `reason` says why.

InferenceGeo string

The geographic region where inference was performed for this request.



InputTokens int64

The number of input tokens which were used.

minimum0



Iterations [BetaIterationsUsage](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)⁠

Per-iteration token usage breakdown.

Each entry represents one sampling iteration, with its own input/output token counts and cache statistics, discriminated by `type`. For `message` entries (model sampling iterations, such as the turns of a server-side tool use loop), this allows you to:

- Calculate the context window size from the last `message` entry
- Understand token accumulation across server-side tool use loops

A `compaction` entry reports the token usage of the compaction operation itself — the server-side request that summarizes the context being closed — NOT the size of the context that was compacted away, and its token counts can be much smaller than that closed context (for example, a compaction that closes a ~200k-token context can report only a few thousand tokens). Do not derive the context window size from a `compaction` entry, even when it is the last entry. A `compaction` entry's tokens are not included in the top-level `usage` fields. When an input-token trigger is in effect (the default — 150,000 tokens unless configured otherwise), each `compaction` entry closes a context that had reached at least that threshold, though the context can exceed it by the final iteration's output and tool results.

One of the following:



OutputTokens int64

The number of output tokens which were used.

minimum0



OutputTokensDetails [BetaOutputTokensDetails](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Breakdown of output tokens by category.

`output_tokens` remains the inclusive, authoritative total used for billing.
This object provides a read-only decomposition for observability — for example,
how many of the billed output tokens were spent on internal reasoning that may
have been summarized before being returned to you.



ThinkingTokens int64

Number of output tokens the model generated as internal reasoning, including
the thinking-block delimiter tokens.

Reflects the raw reasoning the model produced, not the (possibly shorter)
summarized thinking text returned in the response body. Computed by
re-tokenizing the raw reasoning text, so it may differ from the model's exact
generation count by a small number of tokens. Always ≤ `output_tokens`;
`output_tokens - thinking_tokens` approximates the non-reasoning output.

default0

minimum0



ServerToolUse [BetaServerToolUsage](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

The number of server tool requests.



WebFetchRequests int64

The number of web fetch tool requests.

default0

minimum0



WebSearchRequests int64

The number of web search tool requests.

default0

minimum0



ServiceTier BetaUsageServiceTier

If the request used the priority, standard, or batch tier.

One of the following:

const BetaUsageServiceTierStandard BetaUsageServiceTier = "standard"

const BetaUsageServiceTierPriority BetaUsageServiceTier = "priority"

const BetaUsageServiceTierBatch BetaUsageServiceTier = "batch"



Speed BetaUsageSpeed

The inference speed mode used for this request.

One of the following:

const BetaUsageSpeedStandard BetaUsageSpeed = "standard"

const BetaUsageSpeedFast BetaUsageSpeed = "fast"



type BetaUserLocation struct { Type: "approximate"; City; Country; /\* 2 more \*/ }

Type Approximate



City string Optional

The city of the user.

minLength1

maxLength255



Country string Optional

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



Region string Optional

The region of the user.

minLength1

maxLength255



Timezone string Optional

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



type BetaWebFetchBlock struct { Type: "web\_fetch\_result"; Content; RetrievedAt; URL }



Type WebFetchResult

defaultweb\_fetch\_result



Content [BetaDocumentBlock](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



Type Document

defaultdocument



Citations [BetaCitationConfig](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Citation configuration for the document



Enabled bool

defaultfalse



Source BetaDocumentBlockSourceUnion

One of the following:



type BetaBase64PDFSource struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte

MediaType ApplicationPDF



type BetaPlainTextSource struct { Type: "text"; Data; MediaType }

Type Text

Data string

MediaType TextPlain

Title string

The title of the document

RetrievedAt string

ISO 8601 timestamp when the content was retrieved

URL string

Fetched content URL



type BetaWebFetchBlockParam struct { Type: "web\_fetch\_result"; Content; URL; RetrievedAt }

Type WebFetchResult



Content [BetaRequestDocumentBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type Document



Source BetaRequestDocumentBlockSourceUnionParam

One of the following:



type BetaBase64PDFSource struct { Type: "base64"; Data; MediaType }

Type Base64



Data string

formatbyte

MediaType ApplicationPDF



type BetaPlainTextSource struct { Type: "text"; Data; MediaType }

Type Text

Data string

MediaType TextPlain



type BetaContentBlockSourceParam struct { Type: "content"; Content }

Type Content



Content BetaContentBlockSourceContentUnionParam

One of the following:

string



[][BetaContentBlockSourceContentUnionParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



type BetaTextBlockParam struct { Type: "text"; Text; CacheControl; Citations }



type BetaImageBlockParam struct { Type: "image"; Source; CacheControl; Transformations }



type BetaURLPDFSourceParam struct { Type: "url"; URL }

Type URL

URL string



type BetaFileDocumentSourceParam struct { Type: "file"; FileID }

Type File

FileID string



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [BetaCitationsConfigParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Enabled bool Optional



Context string Optional

minLength1



Title string Optional

minLength1

maxLength500

URL string

Fetched content URL

RetrievedAt string Optional

ISO 8601 timestamp when the content was retrieved



type BetaWebFetchTool20250910 struct { Type: "web\_fetch\_20250910"; Name; AllowedCallers; /\* 9 more \*/ }

Type WebFetch20250910



Name WebFetch

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

AllowedDomains []string Optional

List of domains to allow fetching from

BlockedDomains []string Optional

List of domains to block fetching from



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [BetaCitationsConfigParamResp](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Citations configuration for fetched documents. Citations are disabled by default.

Enabled bool Optional

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



MaxContentTokens int64 Optional

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



MaxUses int64 Optional

Maximum number of times the tool can be used in the API request.

minimum1

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



URLSources [BetaWebFetchURLSources](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



type BetaWebFetchTool20260209 struct { Type: "web\_fetch\_20260209"; Name; AllowedCallers; /\* 9 more \*/ }

Type WebFetch20260209



Name WebFetch

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

AllowedDomains []string Optional

List of domains to allow fetching from

BlockedDomains []string Optional

List of domains to block fetching from



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [BetaCitationsConfigParamResp](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Citations configuration for fetched documents. Citations are disabled by default.

Enabled bool Optional

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



MaxContentTokens int64 Optional

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



MaxUses int64 Optional

Maximum number of times the tool can be used in the API request.

minimum1

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



URLSources [BetaWebFetchURLSources](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.



type BetaWebFetchTool20260309 struct { Type: "web\_fetch\_20260309"; Name; AllowedCallers; /\* 10 more \*/ }

Web fetch tool with use\_cache parameter for bypassing cached content.

Type WebFetch20260309



Name WebFetch

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

AllowedDomains []string Optional

List of domains to allow fetching from

BlockedDomains []string Optional

List of domains to block fetching from



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [BetaCitationsConfigParamResp](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Citations configuration for fetched documents. Citations are disabled by default.

Enabled bool Optional

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



MaxContentTokens int64 Optional

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



MaxUses int64 Optional

Maximum number of times the tool can be used in the API request.

minimum1

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



URLSources [BetaWebFetchURLSources](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

UseCache bool Optional

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



type BetaWebFetchTool20260318 struct { Type: "web\_fetch\_20260318"; Name; AllowedCallers; /\* 11 more \*/ }

Type WebFetch20260318



Name WebFetch

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

AllowedDomains []string Optional

List of domains to allow fetching from

BlockedDomains []string Optional

List of domains to block fetching from



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Citations [BetaCitationsConfigParamResp](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Citations configuration for fetched documents. Citations are disabled by default.

Enabled bool Optional

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



MaxContentTokens int64 Optional

Maximum number of tokens used by including web page text content in the context. The limit is approximate and does not apply to binary content such as PDFs.

minimum1



MaxUses int64 Optional

Maximum number of times the tool can be used in the API request.

minimum1



ResponseInclusion BetaWebFetchTool20260318ResponseInclusion Optional

How this tool's result blocks appear in the API response when the result was consumed by a completed code\_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server\_tool\_use and result block pair entirely. Results from direct calls, or from code\_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn.

One of the following:

const BetaWebFetchTool20260318ResponseInclusionFull BetaWebFetchTool20260318ResponseInclusion = "full"

const BetaWebFetchTool20260318ResponseInclusionExcluded BetaWebFetchTool20260318ResponseInclusion = "excluded"

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



URLSources [BetaWebFetchURLSources](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Which sources contribute to the set of URLs the tool may fetch. Omitted means every source.

UseCache bool Optional

Whether to use cached content. Set to false to bypass the cache and fetch fresh content. Only set to false when the user explicitly requests fresh content or when fetching rapidly-changing sources.



type BetaWebFetchToolResultBlock struct { Type: "web\_fetch\_tool\_result"; Content; ToolUseID; Caller }



Type WebFetchToolResult

defaultweb\_fetch\_tool\_result



Content BetaWebFetchToolResultBlockContentUnion

One of the following:



type BetaWebFetchToolResultErrorBlock struct { Type: "web\_fetch\_tool\_result\_error"; ErrorCode }



type BetaWebFetchBlock struct { Type: "web\_fetch\_result"; Content; RetrievedAt; URL }



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Caller BetaWebFetchToolResultBlockCallerUnion Optional

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaWebFetchToolResultBlockParam struct { Type: "web\_fetch\_tool\_result"; Content; ToolUseID; /\* 2 more \*/ }

Type WebFetchToolResult



Content BetaWebFetchToolResultBlockParamContentUnion

One of the following:



type BetaWebFetchToolResultErrorBlockParam struct { Type: "web\_fetch\_tool\_result\_error"; ErrorCode }



type BetaWebFetchBlockParam struct { Type: "web\_fetch\_result"; Content; URL; RetrievedAt }

Type WebFetchResult



Content [BetaRequestDocumentBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

URL string

Fetched content URL

RetrievedAt string Optional

ISO 8601 timestamp when the content was retrieved



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Caller BetaWebFetchToolResultBlockParamCallerUnion Optional

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaWebFetchToolResultErrorBlock struct { Type: "web\_fetch\_tool\_result\_error"; ErrorCode }



Type WebFetchToolResultError

defaultweb\_fetch\_tool\_result\_error



ErrorCode [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:

const BetaWebFetchToolResultErrorCodeInvalidToolInput [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "invalid\_tool\_input"

const BetaWebFetchToolResultErrorCodeURLTooLong [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "url\_too\_long"

const BetaWebFetchToolResultErrorCodeURLNotAllowed [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "url\_not\_allowed"

const BetaWebFetchToolResultErrorCodeURLNotInPriorContext [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "url\_not\_in\_prior\_context"

const BetaWebFetchToolResultErrorCodeURLNotAccessible [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "url\_not\_accessible"

const BetaWebFetchToolResultErrorCodeUnsupportedContentType [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "unsupported\_content\_type"

const BetaWebFetchToolResultErrorCodeTooManyRequests [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "too\_many\_requests"

const BetaWebFetchToolResultErrorCodeMaxUsesExceeded [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "max\_uses\_exceeded"

const BetaWebFetchToolResultErrorCodeUnavailable [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "unavailable"

const BetaWebFetchToolResultErrorCodeContentTooLarge [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "content\_too\_large"



type BetaWebFetchToolResultErrorBlockParam struct { Type: "web\_fetch\_tool\_result\_error"; ErrorCode }

Type WebFetchToolResultError



ErrorCode [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:

const BetaWebFetchToolResultErrorCodeInvalidToolInput [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "invalid\_tool\_input"

const BetaWebFetchToolResultErrorCodeURLTooLong [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "url\_too\_long"

const BetaWebFetchToolResultErrorCodeURLNotAllowed [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "url\_not\_allowed"

const BetaWebFetchToolResultErrorCodeURLNotInPriorContext [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "url\_not\_in\_prior\_context"

const BetaWebFetchToolResultErrorCodeURLNotAccessible [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "url\_not\_accessible"

const BetaWebFetchToolResultErrorCodeUnsupportedContentType [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "unsupported\_content\_type"

const BetaWebFetchToolResultErrorCodeTooManyRequests [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "too\_many\_requests"

const BetaWebFetchToolResultErrorCodeMaxUsesExceeded [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "max\_uses\_exceeded"

const BetaWebFetchToolResultErrorCodeUnavailable [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "unavailable"

const BetaWebFetchToolResultErrorCodeContentTooLarge [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "content\_too\_large"



type BetaWebFetchToolResultErrorCode string

One of the following:

const BetaWebFetchToolResultErrorCodeInvalidToolInput [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "invalid\_tool\_input"

const BetaWebFetchToolResultErrorCodeURLTooLong [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "url\_too\_long"

const BetaWebFetchToolResultErrorCodeURLNotAllowed [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "url\_not\_allowed"

const BetaWebFetchToolResultErrorCodeURLNotInPriorContext [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "url\_not\_in\_prior\_context"

const BetaWebFetchToolResultErrorCodeURLNotAccessible [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "url\_not\_accessible"

const BetaWebFetchToolResultErrorCodeUnsupportedContentType [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "unsupported\_content\_type"

const BetaWebFetchToolResultErrorCodeTooManyRequests [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "too\_many\_requests"

const BetaWebFetchToolResultErrorCodeMaxUsesExceeded [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "max\_uses\_exceeded"

const BetaWebFetchToolResultErrorCodeUnavailable [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "unavailable"

const BetaWebFetchToolResultErrorCodeContentTooLarge [BetaWebFetchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "content\_too\_large"



type BetaWebFetchURLSourceAll struct { Type: "all" }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

Type All



type BetaWebFetchURLSourceExcept struct { Type: "except"; Tools }

The tool filter variant under which every result but the named
tools' contributes.

Type Except



Tools [][BetaWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type ToolReference

Name string



type BetaWebFetchURLSourceNone struct { Type: "none" }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

Type None



type BetaWebFetchURLSourceOnly struct { Type: "only"; Tools }

The tool filter variant under which only the named tools' results
contribute.

Type Only



Tools [][BetaWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type ToolReference

Name string



type BetaWebFetchURLSourceToolReference struct { Type: "tool\_reference"; Name }

One entry of a tool filter's `tools`: it must name a tool declared
in this request's `tools[]`.

Type ToolReference

Name string



type BetaWebFetchURLSources struct { ClientToolResults; ServerToolResults; UserInput }

Which sources contribute to the set of URLs web fetch may fetch.

Each key is a tagged variant: `user_input` is `all` or `none`; the
two tool filters are `all`, `none`, `only` (only the named tools'
results) or `except` (every result but the named tools'). A named tool
must be declared in this request's `tools[]`.



ClientToolResults BetaWebFetchURLSourcesClientToolResultsUnion Optional

Which client tools' results contribute fetchable URLs: "all", "none", or an only or except list of client tool names from tools[].

One of the following:



type BetaWebFetchURLSourceAll struct { Type: "all" }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

Type All



type BetaWebFetchURLSourceNone struct { Type: "none" }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

Type None



type BetaWebFetchURLSourceOnly struct { Type: "only"; Tools }

The tool filter variant under which only the named tools' results
contribute.

Type Only



Tools [][BetaWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type ToolReference

Name string



type BetaWebFetchURLSourceExcept struct { Type: "except"; Tools }

The tool filter variant under which every result but the named
tools' contributes.

Type Except



Tools [][BetaWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type ToolReference

Name string



ServerToolResults BetaWebFetchURLSourcesServerToolResultsUnion Optional

Which server tools' results contribute fetchable URLs: "all", "none", or an only or except list of server tool names from tools[]; only web\_search and web\_fetch results ever contribute.

One of the following:



type BetaWebFetchURLSourceAll struct { Type: "all" }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

Type All



type BetaWebFetchURLSourceNone struct { Type: "none" }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

Type None



type BetaWebFetchURLSourceOnly struct { Type: "only"; Tools }

The tool filter variant under which only the named tools' results
contribute.

Type Only



Tools [][BetaWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type ToolReference

Name string



type BetaWebFetchURLSourceExcept struct { Type: "except"; Tools }

The tool filter variant under which every result but the named
tools' contributes.

Type Except



Tools [][BetaWebFetchURLSourceToolReference](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type ToolReference

Name string



UserInput BetaWebFetchURLSourcesUserInputUnion Optional

Whether URLs in user messages are fetchable: "all" or "none".

One of the following:



type BetaWebFetchURLSourceAll struct { Type: "all" }

The `url_sources` variant under which a source contributes in
full: every result of the tool filter's source, or all user input.

Type All



type BetaWebFetchURLSourceNone struct { Type: "none" }

The `url_sources` variant under which a source contributes nothing:
no result of the tool filter's source, or no user input.

Type None



type BetaWebSearchResultBlock struct { Type: "web\_search\_result"; EncryptedContent; PageAge; /\* 2 more \*/ }



Type WebSearchResult

defaultweb\_search\_result

EncryptedContent string

PageAge string

Title string

URL string



type BetaWebSearchResultBlockParam struct { Type: "web\_search\_result"; EncryptedContent; Title; /\* 2 more \*/ }

Type WebSearchResult

EncryptedContent string

Title string

URL string

PageAge string Optional



type BetaWebSearchTool20250305 struct { Type: "web\_search\_20250305"; Name; AllowedCallers; /\* 7 more \*/ }

Type WebSearch20250305



Name WebSearch

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

AllowedDomains []string Optional

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

BlockedDomains []string Optional

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



MaxUses int64 Optional

Maximum number of times the tool can be used in the API request.

minimum1

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



UserLocation [BetaUserLocation](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Parameters for the user's location. Used to provide more relevant search results.

Type Approximate



City string Optional

The city of the user.

minLength1

maxLength255



Country string Optional

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



Region string Optional

The region of the user.

minLength1

maxLength255



Timezone string Optional

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



type BetaWebSearchTool20260209 struct { Type: "web\_search\_20260209"; Name; AllowedCallers; /\* 7 more \*/ }

Type WebSearch20260209



Name WebSearch

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

AllowedDomains []string Optional

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

BlockedDomains []string Optional

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



MaxUses int64 Optional

Maximum number of times the tool can be used in the API request.

minimum1

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



UserLocation [BetaUserLocation](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Parameters for the user's location. Used to provide more relevant search results.

Type Approximate



City string Optional

The city of the user.

minLength1

maxLength255



Country string Optional

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



Region string Optional

The region of the user.

minLength1

maxLength255



Timezone string Optional

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



type BetaWebSearchTool20260318 struct { Type: "web\_search\_20260318"; Name; AllowedCallers; /\* 8 more \*/ }

Type WebSearch20260318



Name WebSearch

Name of the tool.

This is how the tool will be called by the model and in `tool_use` blocks.



AllowedCallers []string Optional

One of the following:

"direct"

"code\_execution\_20250825"

"code\_execution\_20260120"

"code\_execution\_20260521"

AllowedDomains []string Optional

If provided, only these domains will be included in results. Cannot be used alongside `blocked_domains`.

BlockedDomains []string Optional

If provided, these domains will never appear in results. Cannot be used alongside `allowed_domains`.



CacheControl [BetaCacheControlEphemeral](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"

DeferLoading bool Optional

If true, tool will not be included in initial system prompt. Only loaded when returned via tool\_reference from tool search.



MaxUses int64 Optional

Maximum number of times the tool can be used in the API request.

minimum1



ResponseInclusion BetaWebSearchTool20260318ResponseInclusion Optional

How this tool's result blocks appear in the API response when the result was consumed by a completed code\_execution call in the same turn. 'full' returns the complete content (default). 'excluded' drops the nested server\_tool\_use and result block pair entirely. Results from direct calls, or from code\_execution calls that paused before completing, are always returned in full so they can be sent back on the next turn.

One of the following:

const BetaWebSearchTool20260318ResponseInclusionFull BetaWebSearchTool20260318ResponseInclusion = "full"

const BetaWebSearchTool20260318ResponseInclusionExcluded BetaWebSearchTool20260318ResponseInclusion = "excluded"

Strict bool Optional

When true, guarantees schema validation on tool names and inputs



UserLocation [BetaUserLocation](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Parameters for the user's location. Used to provide more relevant search results.

Type Approximate



City string Optional

The city of the user.

minLength1

maxLength255



Country string Optional

The two letter [ISO country code](https://en.wikipedia.org/wiki/ISO_3166-1_alpha-2) of the user.

minLength2

maxLength2



Region string Optional

The region of the user.

minLength1

maxLength255



Timezone string Optional

The [IANA timezone](https://nodatime.org/TimeZones) of the user.

minLength1

maxLength255



type BetaWebSearchToolRequestErrorParam struct { Type: "web\_search\_tool\_result\_error"; ErrorCode }

Type WebSearchToolResultError



ErrorCode [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:

const BetaWebSearchToolResultErrorCodeInvalidToolInput [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "invalid\_tool\_input"

const BetaWebSearchToolResultErrorCodeUnavailable [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "unavailable"

const BetaWebSearchToolResultErrorCodeMaxUsesExceeded [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "max\_uses\_exceeded"

const BetaWebSearchToolResultErrorCodeTooManyRequests [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "too\_many\_requests"

const BetaWebSearchToolResultErrorCodeQueryTooLong [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "query\_too\_long"

const BetaWebSearchToolResultErrorCodeRequestTooLarge [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "request\_too\_large"



type BetaWebSearchToolResultBlock struct { Type: "web\_search\_tool\_result"; Content; ToolUseID; Caller }



Type WebSearchToolResult

defaultweb\_search\_tool\_result



Content [BetaWebSearchToolResultBlockContentUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



Caller BetaWebSearchToolResultBlockCallerUnion Optional

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaWebSearchToolResultBlockContentUnion interface{…}

One of the following:



type BetaWebSearchToolResultError struct { Type: "web\_search\_tool\_result\_error"; ErrorCode }



Type WebSearchToolResultError

defaultweb\_search\_tool\_result\_error



ErrorCode [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:

const BetaWebSearchToolResultErrorCodeInvalidToolInput [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "invalid\_tool\_input"

const BetaWebSearchToolResultErrorCodeUnavailable [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "unavailable"

const BetaWebSearchToolResultErrorCodeMaxUsesExceeded [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "max\_uses\_exceeded"

const BetaWebSearchToolResultErrorCodeTooManyRequests [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "too\_many\_requests"

const BetaWebSearchToolResultErrorCodeQueryTooLong [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "query\_too\_long"

const BetaWebSearchToolResultErrorCodeRequestTooLarge [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "request\_too\_large"



[][BetaWebSearchResultBlock](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)



Type WebSearchResult

defaultweb\_search\_result

EncryptedContent string

PageAge string

Title string

URL string



type BetaWebSearchToolResultBlockParam struct { Type: "web\_search\_tool\_result"; Content; ToolUseID; /\* 2 more \*/ }

Type WebSearchToolResult



Content [BetaWebSearchToolResultBlockParamContentUnion](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:



ToolUseID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



CacheControl [BetaCacheControlEphemeralParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) Optional

Create a cache control breakpoint at this content block.

Type Ephemeral



TTL BetaCacheControlEphemeralTTL Optional

The time-to-live for the cache control breakpoint.

This may be one the following values:

- `5m`: 5 minutes
- `1h`: 1 hour

Defaults to `5m`. See [prompt caching pricing](https://platform.claude.com/docs/en/build-with-claude/prompt-caching) for details.

One of the following:

const BetaCacheControlEphemeralTTLTTL5m BetaCacheControlEphemeralTTL = "5m"

const BetaCacheControlEphemeralTTLTTL1h BetaCacheControlEphemeralTTL = "1h"



Caller BetaWebSearchToolResultBlockParamCallerUnion Optional

One of the following:



type BetaDirectCaller struct { Type: "direct" }

Tool invocation directly from the model.

Type Direct



type BetaServerToolCaller struct { Type: "code\_execution\_20250825"; ToolID }

Tool invocation generated by a server-side tool.

Type CodeExecution20250825



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaServerToolCaller20260120 struct { Type: "code\_execution\_20260120"; ToolID }

Type CodeExecution20260120



ToolID string

pattern^srvtoolu\_[a-zA-Z0-9\_]+$



type BetaWebSearchToolResultBlockParamContentUnion interface{…}

One of the following:



[][BetaWebSearchResultBlockParam](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

Type WebSearchResult

EncryptedContent string

Title string

URL string

PageAge string Optional



type BetaWebSearchToolRequestErrorParam struct { Type: "web\_search\_tool\_result\_error"; ErrorCode }

Type WebSearchToolResultError



ErrorCode [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:

const BetaWebSearchToolResultErrorCodeInvalidToolInput [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "invalid\_tool\_input"

const BetaWebSearchToolResultErrorCodeUnavailable [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "unavailable"

const BetaWebSearchToolResultErrorCodeMaxUsesExceeded [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "max\_uses\_exceeded"

const BetaWebSearchToolResultErrorCodeTooManyRequests [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "too\_many\_requests"

const BetaWebSearchToolResultErrorCodeQueryTooLong [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "query\_too\_long"

const BetaWebSearchToolResultErrorCodeRequestTooLarge [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "request\_too\_large"



type BetaWebSearchToolResultError struct { Type: "web\_search\_tool\_result\_error"; ErrorCode }



Type WebSearchToolResultError

defaultweb\_search\_tool\_result\_error



ErrorCode [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01)

One of the following:

const BetaWebSearchToolResultErrorCodeInvalidToolInput [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "invalid\_tool\_input"

const BetaWebSearchToolResultErrorCodeUnavailable [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "unavailable"

const BetaWebSearchToolResultErrorCodeMaxUsesExceeded [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "max\_uses\_exceeded"

const BetaWebSearchToolResultErrorCodeTooManyRequests [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "too\_many\_requests"

const BetaWebSearchToolResultErrorCodeQueryTooLong [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "query\_too\_long"

const BetaWebSearchToolResultErrorCodeRequestTooLarge [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "request\_too\_large"



type BetaWebSearchToolResultErrorCode string

One of the following:

const BetaWebSearchToolResultErrorCodeInvalidToolInput [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "invalid\_tool\_input"

const BetaWebSearchToolResultErrorCodeUnavailable [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "unavailable"

const BetaWebSearchToolResultErrorCodeMaxUsesExceeded [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "max\_uses\_exceeded"

const BetaWebSearchToolResultErrorCodeTooManyRequests [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "too\_many\_requests"

const BetaWebSearchToolResultErrorCodeQueryTooLong [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "query\_too\_long"

const BetaWebSearchToolResultErrorCodeRequestTooLarge [BetaWebSearchToolResultErrorCode](https://platform.claude.com/docs/en/api/go/beta/messages?version=2023-06-01) = "request\_too\_large"

#### Messages[Batches](https://platform.claude.com/docs/en/api/go/beta/messages/batches?version=2023-06-01)

##### [Create a Message Batch](https://platform.claude.com/docs/en/api/go/beta/messages/batches/create?version=2023-06-01)

client.Beta.Messages.Batches.New(ctx, params) (\*[BetaMessageBatch](https://platform.claude.com/docs/en/api/go/beta/messages/batches?version=2023-06-01), error)

POST/v1/messages/batches

Send a batch of Message creation requests.

##### [Retrieve a Message Batch](https://platform.claude.com/docs/en/api/go/beta/messages/batches/retrieve?version=2023-06-01)

client.Beta.Messages.Batches.Get(ctx, messageBatchID, query) (\*[BetaMessageBatch](https://platform.claude.com/docs/en/api/go/beta/messages/batches?version=2023-06-01), error)

GET/v1/messages/batches/{message\_batch\_id}

This endpoint is idempotent and can be used to poll for Message Batch completion. To access the results of a Message Batch, make a request to the `results_url` field in the response.

##### [List Message Batches](https://platform.claude.com/docs/en/api/go/beta/messages/batches/list?version=2023-06-01)

client.Beta.Messages.Batches.List(ctx, params) (\*Page[[BetaMessageBatch](https://platform.claude.com/docs/en/api/go/beta/messages/batches?version=2023-06-01)], error)

GET/v1/messages/batches

List all Message Batches within a Workspace. Most recently created batches are returned first.

##### [Cancel a Message Batch](https://platform.claude.com/docs/en/api/go/beta/messages/batches/cancel?version=2023-06-01)

client.Beta.Messages.Batches.Cancel(ctx, messageBatchID, body) (\*[BetaMessageBatch](https://platform.claude.com/docs/en/api/go/beta/messages/batches?version=2023-06-01), error)

POST/v1/messages/batches/{message\_batch\_id}/cancel

Batches may be canceled any time before processing ends. Once cancellation is initiated, the batch enters a `canceling` state, at which time the system may complete any in-progress, non-interruptible requests before finalizing cancellation.

##### [Delete a Message Batch](https://platform.claude.com/docs/en/api/go/beta/messages/batches/delete?version=2023-06-01)

client.Beta.Messages.Batches.Delete(ctx, messageBatchID, body) (\*[BetaDeletedMessageBatch](https://platform.claude.com/docs/en/api/go/beta/messages/batches?version=2023-06-01), error)

DELETE/v1/messages/batches/{message\_batch\_id}

##### [Retrieve Message Batch results](https://platform.claude.com/docs/en/api/go/beta/messages/batches/results?version=2023-06-01)

client.Beta.Messages.Batches.ResultsStreaming(ctx, messageBatchID, query) \*jsonl.Stream[[BetaMessageBatchIndividualResponse](https://platform.claude.com/docs/en/api/go/beta/messages/batches?version=2023-06-01)]

GET/v1/messages/batches/{message\_batch\_id}/results

Streams the results of a Message Batch as a `.jsonl` file.

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fbeta%2Fmessages+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
