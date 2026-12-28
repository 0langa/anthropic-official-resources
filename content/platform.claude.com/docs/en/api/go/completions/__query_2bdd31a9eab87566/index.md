# Completions

API versionAPI version: 2023-06-01

LanguageLanguage: Go



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/go/completions).

##### Endpoints

##### [Create a Text Completion](https://platform.claude.com/docs/en/api/go/completions/create?version=2023-06-01)

Deprecated

client.Completions.New(ctx, params) (\*[Completion](https://platform.claude.com/docs/en/api/go/completions?version=2023-06-01), error)

POST/v1/complete

[Legacy] Create a Text Completion.

##### Models



type Completion struct { Type: "completion"; ID; Completion; /\* 2 more \*/ }



Type Completion

Object type.

For Text Completions, this is always `"completion"`.

defaultcompletion



ID string

Unique object identifier.

The format and length of IDs may change over time.

Completion string

The resulting completion up to and excluding the stop sequences.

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

StopReason string

The reason that we stopped.

This may be one the following values:

- `"stop_sequence"`: we reached a stop sequence — either provided by you via the `stop_sequences` parameter, or a stop sequence built into the model
- `"max_tokens"`: we exceeded `max_tokens_to_sample` or the model's maximum

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fgo%2Fcompletions+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
