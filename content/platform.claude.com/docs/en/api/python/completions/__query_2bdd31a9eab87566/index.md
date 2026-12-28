# Completions

API versionAPI version: 2023-06-01

LanguageLanguage: Python



This page documents an older API version, 2023-06-01. The page is no longer updated, but newer models and features also work with 2023-06-01. To read about them, [see this page for the latest version, 2026-10-21](https://platform.claude.com/docs/en/api/python/completions).



This resource is not implemented in the Python SDK, but it is available in the following languages: [TypeScript](https://platform.claude.com/docs/en/api/typescript/completions?version=2023-06-01), [Go](https://platform.claude.com/docs/en/api/go/completions?version=2023-06-01), [HTTP](https://platform.claude.com/docs/en/api/http/completions?version=2023-06-01), [CLI](https://platform.claude.com/docs/en/api/cli/completions?version=2023-06-01), [Java](https://platform.claude.com/docs/en/api/java/completions?version=2023-06-01), and [Ruby](https://platform.claude.com/docs/en/api/ruby/completions?version=2023-06-01). The HTTP reference is shown below.

##### Endpoints

##### [Create a Text Completion](https://platform.claude.com/docs/en/api/http/completions/create?version=2023-06-01)

Deprecated

POST/v1/complete

[Legacy] Create a Text Completion.

##### Models



Completion object{ type: "completion", id, completion, 2 more }



type: "completion"

Object type.

For Text Completions, this is always `"completion"`.

defaultcompletion



id: string

Unique object identifier.

The format and length of IDs may change over time.

completion: string

The resulting completion up to and excluding the stop sequences.



model: [Model](https://platform.claude.com/docs/en/api/http/messages?version=2023-06-01)

The model that will complete your prompt.

See [models](https://docs.anthropic.com/en/docs/models-overview) for additional details and options.

One of the following:

"claude-haiku-5-5"

Fastest model for high-volume, real-time tasks

"claude-sonnet-5-5"

Efficient model for coding and agents

"claude-fable-5-1"

Frontier intelligence for ambitious tasks across coding, scientific discovery, and enterprise workflows

"claude-opus-5-5"

Powerful intelligence for coding, knowledge work, and long-running agents

"claude-mythos-5-1"

Our most capable model for cybersecurity and biology research, available through trusted access programs

"claude-sonnet-5"

Efficient model for coding and agents

"claude-fable-5"

Next generation of intelligence for the hardest knowledge work and coding problems

"claude-mythos-5"

Most capable model for cybersecurity and biology research

"claude-opus-5"

Powerful intelligence for long-running agents and coding

"claude-opus-4-8"

Powerful intelligence for long-running agents and coding

"claude-opus-4-7"

Powerful intelligence for long-running agents and coding

"claude-opus-4-6"

Powerful intelligence for long-running agents and coding

"claude-sonnet-4-6"

Best combination of speed and intelligence

"claude-haiku-4-5"

"claude-haiku-4-5-20251001"

"claude-opus-4-5"

Powerful intelligence for long-running agents and coding

"claude-opus-4-5-20251101"

Powerful intelligence for long-running agents and coding



"claude-mythos-preview"⁠Deprecated

New class of intelligence, strongest in coding and cybersecurity

Will reach end-of-life on June 30, 2026. Please migrate to claude-mythos-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



"claude-sonnet-4-5"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.



"claude-sonnet-4-5-20250929"⁠Deprecated

High-performance model for agents and coding

Will reach end-of-life on November 30, 2026. Please migrate to claude-sonnet-5-5. Visit <https://docs.anthropic.com/en/docs/resources/model-deprecations> for more information.

string



stop\_reason: string or null

The reason that we stopped.

This may be one the following values:

- `"stop_sequence"`: we reached a stop sequence — either provided by you via the `stop_sequences` parameter, or a stop sequence built into the model
- `"max_tokens"`: we exceeded `max_tokens_to_sample` or the model's maximum

[Discuss with Claude](https://claude.ai/new?q=Read+https%3A%2F%2Fplatform.claude.com%2Fdocs%2Fen%2Fapi%2Fpython%2Fcompletions+so+that+I+can+ask+you+questions+about+it&surface=chat)Share pageLink copied
