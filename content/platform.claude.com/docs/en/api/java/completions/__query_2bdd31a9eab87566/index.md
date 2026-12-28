# Completions

API versionAPI version: 2023-06-01

LanguageLanguage: Java



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/java/completions).

##### Endpoints

##### [Create a Text Completion](https://platform.claude.com/docs/en/api/java/completions/create?version=2023-06-01)

Deprecated

[Completion](https://platform.claude.com/docs/en/api/java/completions?version=2023-06-01) completions().create(params, requestOptions = RequestOptions.none())

POST/v1/complete

[Legacy] Create a Text Completion.

##### Models



class Completion { type = "completion"; id; completion; /\* 2 more \*/ }



JsonValue type = "completion"

Object type.

For Text Completions, this is always `"completion"`.



String id

Unique object identifier.

The format and length of IDs may change over time.

String completion

The resulting completion up to and excluding the stop sequences.



Model model

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

CLAUDE\_HAIKU\_5\_5("claude-haiku-5-5")

Fastest model for high-volume, real-time tasks

CLAUDE\_SONNET\_5\_5("claude-sonnet-5-5")

Efficient model for coding and agents

CLAUDE\_FABLE\_5\_1("claude-fable-5-1")

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

CLAUDE\_OPUS\_5\_5("claude-opus-5-5")

Powerful intelligence for coding, knowledge work, and long-running agents

CLAUDE\_MYTHOS\_5\_1("claude-mythos-5-1")

Our most capable model for cybersecurity and biology research, available through trusted access programs

CLAUDE\_SONNET\_5("claude-sonnet-5")

Efficient model for coding and agents

CLAUDE\_FABLE\_5("claude-fable-5")

Next generation of intelligence for the hardest knowledge work and coding problems

CLAUDE\_MYTHOS\_5("claude-mythos-5")

Most capable model for cybersecurity and biology research

CLAUDE\_OPUS\_5("claude-opus-5")

Powerful intelligence for long-running agents and coding

CLAUDE\_OPUS\_4\_8("claude-opus-4-8")

Powerful intelligence for long-running agents and coding

CLAUDE\_OPUS\_4\_7("claude-opus-4-7")

Powerful intelligence for long-running agents and coding

CLAUDE\_OPUS\_4\_6("claude-opus-4-6")

Powerful intelligence for long-running agents and coding

CLAUDE\_SONNET\_4\_6("claude-sonnet-4-6")

Best combination of speed and intelligence

CLAUDE\_HAIKU\_4\_5("claude-haiku-4-5")

CLAUDE\_HAIKU\_4\_5\_20251001("claude-haiku-4-5-20251001")

CLAUDE\_OPUS\_4\_5("claude-opus-4-5")

Powerful intelligence for long-running agents and coding

CLAUDE\_OPUS\_4\_5\_20251101("claude-opus-4-5-20251101")

Powerful intelligence for long-running agents and coding



CLAUDE\_MYTHOS\_PREVIEW("claude-mythos-preview")⁠Deprecated

New class of intelligence, strongest in coding and cybersecurity

Will reach end-of-life on June 30, 2026. Please migrate to claude-mythos-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



CLAUDE\_SONNET\_4\_5("claude-sonnet-4-5")⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



CLAUDE\_SONNET\_4\_5\_20250929("claude-sonnet-4-5-20250929")⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



Optional<String> stopReason

The reason that we stopped.

This may be one the following values:

- `"stop_sequence"`: we reached a stop sequence — either provided by you via the `stop_sequences` parameter, or a stop sequence built into the model
- `"max_tokens"`: we exceeded `max_tokens_to_sample` or the model's maximum

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fjava%2Fcompletions+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
