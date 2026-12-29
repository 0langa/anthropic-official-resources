---
title: Claude API errors
url: https://platform.claude.com/docs/en/api/errors
description: Understand the HTTP status codes, error response shape, and request IDs the Claude API returns, and handle errors with the SDK's typed exceptions.
---

To find the SDK error that an API error becomes, see [SDK error types](https://platform.claude.com/docs/en/api/errors?sdk_languages=java#sdk-error-types). To catch it in your code, see [Handle errors](https://platform.claude.com/docs/en/api/handle-errors?sdk_languages=java). For TLS failures, see [TLS handshake errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=java#tls-handshake-errors).

## HTTP errors

The API follows a predictable HTTP error code format:

* 400 - `invalid_request_error`: There’s an issue with the format or content of your request. The API might also use this error type for other 4XX status codes not listed in this section. The API also returns a 400 when usage reaches an organization or workspace [spend limit you set](https://platform.claude.com/docs/en/api/rate-limits?sdk_languages=java#setting-your-own-spend-limit). Limits on the [Claude Code workspace](https://platform.claude.com/docs/en/manage-claude/workspaces?sdk_languages=java#claude-code-workspace) are the exception: they can return a 429 instead. If the message names a problem with your request, look for it in [Common validation errors](https://platform.claude.com/docs/en/api/errors?sdk_languages=java#common-validation-errors).

* 401 - `authentication_error`: There’s an issue with your credential (for example, an API key that’s malformed, revoked, or expired; see [Key expiration](https://platform.claude.com/docs/en/manage-claude/api-keys?sdk_languages=java#key-expiration)). On Claude Platform on AWS, this can also indicate a problem with your AWS credentials or SigV4 signature. For the credentials you can send, see [Authentication](https://platform.claude.com/docs/en/manage-claude/authentication?sdk_languages=java). To create a key, see [Get your Claude API key](https://platform.claude.com/docs/en/get-api-key?sdk_languages=java).

  On Claude Models on Google Cloud (Anthropic managed), a 401 can mean a problem with your [Google Cloud credentials](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/anthropic-managed?sdk_languages=java#authentication).

  A 401 whose message begins `CORS requests are not allowed for this Organization` is not a problem with your credential. The request includes an `Origin` header, which browsers add, and a setting on your organization or workspace blocks requests sent directly from a browser. The message continues `because of custom retention settings` or `because of its settings`. The first ending appears only for data retention arrangements, such as zero data retention (ZDR). The second appears for every other setting that blocks browser requests. No change to the browser request fixes it, so send the request from your own back end; see [Browser-based applications](https://platform.claude.com/docs/en/manage-claude/authentication?sdk_languages=java#browser-based-applications).

* 402 - `billing_error`: There’s an issue with your billing or payment information. Check your payment details in the [Claude Console](https://platform.claude.com), or in AWS Marketplace if you’re using Claude Platform on AWS.

* 403 - `permission_error`: Your API key does not have permission to use the specified resource. Check your organization’s access and workspace settings in the [Claude Console](https://platform.claude.com).

  In Claude Code and the Claude Agent SDK, continuing a conversation from another organization can cause a 403. For the fix, see [A 403 error for a conversation from another organization](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking?sdk_languages=java#another-organization-403).

  On Claude Models on Google Cloud (Anthropic managed), Google Cloud checks each request before forwarding it to Anthropic. To fix a 403, do the following:

  * Check that `claude.googleapis.com` is enabled on your project.
  * Check that the caller’s [IAM role](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/anthropic-managed?sdk_languages=java#iam-roles) allows the request.
  * If the 403 says `Permission 'UNKNOWN' denied`, check the request’s path. Google Cloud doesn’t offer that route, so no IAM role fixes it.

* 404 - `not_found_error`: The requested resource was not found. Check the endpoint path and any resource IDs in the request URL.

* 409 - `conflict_error`: The request conflicts with the current state of a resource. For example, the resource was modified concurrently, or a value that must be unique is already in use. Resolve the conflict, then retry the request.

* 413 - `request_too_large`: Request exceeds the maximum allowed number of bytes. See [Request size limits](https://platform.claude.com/docs/en/api/errors?sdk_languages=java#request-size-limits) for per-endpoint maximums.

* 429 - `rate_limit_error`: Your organization has hit a [rate limit](https://platform.claude.com/docs/en/api/rate-limits?sdk_languages=java), reached its usage tier’s monthly spend cap, or reached a spend limit on the Claude Code workspace. A tier spend-cap 429 has no `retry-after` header and keeps failing until access resumes; see [Reaching your spend cap](https://platform.claude.com/docs/en/api/rate-limits?sdk_languages=java#reaching-your-spend-cap) for how to recognize it. A sharp increase in usage can also cause a 429 even while you’re under your rate limits; see [Ramp limits](https://platform.claude.com/docs/en/api/rate-limits?sdk_languages=java#ramp-limits).

  To tell the spend cap from a rate limit in code, check the [error code](https://platform.claude.com/docs/en/api/errors?sdk_languages=java#error-codes).

  A 429 can also have the error code `schema_compilation_rate_limit_exceeded`. It means that your organization used up its share of the time to compile JSON output schemas. Retry later, or send fewer different schemas. See [Schema compilation](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/schema-rules?sdk_languages=java#schema-compilation) in Structured outputs schema rules.

* 500 - `api_error`: An unexpected error has occurred internal to Anthropic’s systems. Don’t retry if the response’s `x-should-retry` header is `false` (see [Retries](https://platform.claude.com/docs/en/api/errors?sdk_languages=java#retries)). If the error persists, contact support with the [request ID](https://platform.claude.com/docs/en/api/errors?sdk_languages=java#request-id). If the error type is `timeout_error` instead, see the 504 entry.

* 504 - `timeout_error`: The request timed out while processing. The API also returns `timeout_error` with other status codes, such as a 500 when a request reaches the server’s time limit before the response starts. For long-running Messages API requests, use the [streaming Messages API](https://platform.claude.com/docs/en/build-with-claude/streaming?sdk_languages=java). See [Long requests](https://platform.claude.com/docs/en/api/errors?sdk_languages=java#long-requests) for more options.

* 529 - `overloaded_error`: The API is temporarily overloaded.

  <Warning>
    A 529 error can occur when the API experiences high traffic across all users.
  </Warning>

  A 529 can also mean that the API can’t compile your JSON output schema right now. Retry later. See [Schema compilation](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/schema-rules?sdk_languages=java#schema-compilation) in Structured outputs schema rules.

When receiving a [streaming](https://platform.claude.com/docs/en/build-with-claude/streaming?sdk_languages=java) response over server-sent events (SSE), an error can occur after the API returns a 200 response. In that case, error handling doesn’t follow these standard mechanisms. See [Error events](https://platform.claude.com/docs/en/build-with-claude/streaming?sdk_languages=java#error-events) for the shape of mid-stream errors.

The SDK doesn’t retry an error in a stream. To catch one, see [Handle an error in a stream](https://platform.claude.com/docs/en/api/handle-errors?sdk_languages=java#handle-an-error-in-a-stream).

### Retries

By default, the SDK retries a failed request up to two times (three attempts in all). To change the number of retries, set `.maxRetries()` (java: `.maxRetries()`) on the client. A value of `0` turns retries off.

For each failed attempt, the SDK determines two things:

* **Whether the SDK retries:** If the response has an `x-should-retry` header (`true` or `false`), the SDK follows it. Otherwise, the SDK retries connection errors, timeouts, and the statuses 408, 409, 429, and 500 and above.
* **How long the SDK waits:** If the response has a `retry-after` header, the SDK waits as long as the header says. Otherwise, it uses exponential backoff from 0.5 to 8 seconds.

The Go SDK retries some create methods in fewer cases. See [Retries for create methods in the Go SDK](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/go?sdk_languages=java#retries-for-create-methods).

Without the SDK, follow `x-should-retry` and `retry-after` in your own code and use backoff and a retry limit.

## Request size limits

The first-party Claude API enforces these request size limits. For other platforms, see the [API overview](https://platform.claude.com/docs/en/api/overview?sdk_languages=java#request-size-limits).

| Endpoint type | Maximum request size |
| ----- | ----- |
| Messages API | 128 MB |
| Token Counting API | 128 MB |
| [Batch API](https://platform.claude.com/docs/en/build-with-claude/batch-processing?sdk_languages=java) | 256 MB |
| [Files API](https://platform.claude.com/docs/en/build-with-claude/files?sdk_languages=java) | 500 MB |

If you exceed these limits, you’ll receive a 413 `request_too_large` error. On the first-party Claude API, Cloudflare returns this error before the request reaches the API servers.

## Error shapes

The API always returns errors as JSON, with a top-level `error` object that always includes a `type` and `message` value. The response also includes a `request_id` field for easier tracking and debugging. For example:

```json JSON
{
  "type": "error",
  "error": {
    "type": "not_found_error",
    "message": "The requested resource could not be found."
  },
  "request_id": "req_011CSHoEeqs5C35K2UUqR7Fy"
}
```

Under the [API versioning policy](https://platform.claude.com/docs/en/api/versioning?sdk_languages=java), the values within these objects can expand, and new `type` values can appear.

### Error codes

Some errors also have an error code in `error.details.error_code`. One `type` can cover several causes, and a code names one of them.

For example, hitting a rate limit and reaching your [monthly spend cap](https://platform.claude.com/docs/en/api/rate-limits?sdk_languages=java#reaching-your-spend-cap) both cause a 429 `rate_limit_error`. On the Messages API, the spend-cap response adds a code:

```json JSON
{
  "type": "error",
  "error": {
    "type": "rate_limit_error",
    "message": "You have reached your API usage limits: ...",
    "details": { "error_code": "enforced_spend_limit_reached" }
  },
  "request_id": "req_018EeWyXxfu5pfWkrYcMdjWG"
}
```

Other APIs that return this 429, such as Claude Managed Agents, don’t add the code. There, only the `message` tells the two causes apart, and you shouldn’t match it in code. A spend-cap 429 keeps failing until access resumes, so limit your retries after a 429.

The set of codes can grow. If an error has no code or has a code that you don’t recognize, handle it by its `type` or HTTP status.

For the full list of codes, see [`ErrorDetails`](https://platform.claude.com/docs/en/api/$shared?sdk_languages=java#error_details) in the API reference. To find the codes that a method can return, see [Handle a specific error code](https://platform.claude.com/docs/en/api/handle-errors?sdk_languages=java#handle-a-specific-error-code).

## SDK error types

This section lists what to catch or check in the SDK for each kind of error. To write a handler, see [Handle errors](https://platform.claude.com/docs/en/api/handle-errors?sdk_languages=java).

<Tabs>
  <Tab title="Java">
    These classes are in the `com.anthropic.errors` package unless a row names another. A class also catches its subclasses, so put the narrower class first. For example, `RateLimitException` also catches `EnforcedSpendLimitReachedException`.

    | To handle | Catch |
    | ----- | ----- |
    | One [error code](https://platform.claude.com/docs/en/api/errors?sdk_languages=java#error-codes) | Its own class, such as `com.anthropic.models.EnforcedSpendLimitReachedException` (see [Handle a specific error code](https://platform.claude.com/docs/en/api/handle-errors?sdk_languages=java#handle-a-specific-error-code)) |
    | 400 | `BadRequestException` |
    | 401 | `UnauthorizedException` |
    | 403 | `PermissionDeniedException` |
    | 404 | `NotFoundException` |
    | 409 | `ConflictException` |
    | 413 | `ContentTooLargeException` |
    | 422 | `UnprocessableEntityException` |
    | 429 | `RateLimitException` |
    | 504 | `GatewayTimeoutException` |
    | 529 | `OverloadedException` |
    | Every 5xx, such as 500, 504, and 529 | `InternalServerException` |
    | An error event in a stream | `SseException` |
    | Every error response and every error event in a stream | `AnthropicServiceException` |
    | A connection failure, a client timeout, or a connection that drops in mid-stream | `AnthropicIoException` |
    | Every error in this table | `AnthropicException` |

    For a status that has no row, such as 402, catch `AnthropicServiceException` and compare its `statusCode()`.

    The error’s `errorCode()` and `type()` each return an `Optional`.

    To read the response headers, see [Error handling in Java](https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/java?sdk_languages=java#error-handling).
  </Tab>
</Tabs>

The table goes by HTTP status and error code, not by `error.type`:

* A 503 with `overloaded_error` counts as a 5xx, not as a 529.
* An error event in a stream never matches a status row or a code’s class. Its HTTP status is the stream’s 200 or is missing.

To go by `error.type` instead, check the error’s `type()` (java: `type()`) as in [Handle an error in a stream](https://platform.claude.com/docs/en/api/handle-errors?sdk_languages=java#handle-an-error-in-a-stream).

## Request ID

Every API response includes a unique `request-id` header. This header contains a value such as `req_018EeWyXxfu5pfWkrYcMdjWG`. The same identifier appears as the `request_id` field in [error response bodies](https://platform.claude.com/docs/en/api/errors?sdk_languages=java#error-shapes). When contacting support about a specific request, include this ID to help quickly resolve your issue.

On [Claude Platform on AWS](https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws?sdk_languages=java), responses include two request IDs: the AWS request ID (`x-amzn-requestid`, primary, indexed in CloudTrail) and the Anthropic request ID (`request-id`, secondary). Use the AWS request ID for CloudTrail lookups and the Anthropic request ID for Anthropic support tickets.

When the API returns an error response, read the ID from the SDK error in `requestId()` (java: `requestId()`). For a sample, see [Catch errors by kind](https://platform.claude.com/docs/en/api/handle-errors?sdk_languages=java#catch-errors-by-kind). When a request succeeds, read the ID from the response.

The Python, TypeScript, and Rust SDKs expose the request ID on top-level response objects, as `_request_id`. The C#, Go, Java, and PHP SDKs expose it through their raw-response accessors, and the Ruby SDK through [middleware](https://platform.claude.com/docs/en/cli-sdks-libraries/middleware?sdk_languages=java). In every SDK except Ruby, use `.withRawResponse()` (java: `.withRawResponse()`) to read any other [response header](https://platform.claude.com/docs/en/api/overview?sdk_languages=java#response-headers), such as `anthropic-organization-id` and [`anthropic-workspace-id`](https://platform.claude.com/docs/en/manage-claude/workspaces?sdk_languages=java#identify-the-workspace-behind-an-api-response). In Ruby, use the same middleware. On Claude Platform on AWS, use the raw-response accessor to read the AWS request ID (`x-amzn-requestid`) as well:

<CodeGroup>
  ```java Java
  import com.anthropic.client.AnthropicClient;
  import com.anthropic.client.okhttp.AnthropicOkHttpClient;
  import com.anthropic.core.http.HttpResponseFor;
  import com.anthropic.models.messages.Message;
  import com.anthropic.models.messages.MessageCreateParams;
  import com.anthropic.models.messages.Model;

  void main() {
      AnthropicClient client = AnthropicOkHttpClient.fromEnv();

      HttpResponseFor<Message> response = client.messages().withRawResponse().create(
          MessageCreateParams.builder()
              .model(Model.CLAUDE_SONNET_5)
              .maxTokens(1024)
              .addUserMessage("Hello, Claude")
              .build()
      );

      IO.println("Request ID: " + response.requestId().orElse(null));
  }
  ```
</CodeGroup>

For Claude Platform on AWS request-ID examples in other languages, see [Request IDs](https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws?sdk_languages=java#request-ids).

## Long requests

<Warning>
  Consider using the [streaming Messages API](https://platform.claude.com/docs/en/build-with-claude/streaming?sdk_languages=java) or [Message Batches API](https://platform.claude.com/docs/en/api/messages/batches/create?sdk_languages=java) for long-running requests, especially those over 10 minutes.
</Warning>

Avoid setting a large `max_tokens` value without using the [streaming Messages API](https://platform.claude.com/docs/en/build-with-claude/streaming?sdk_languages=java) or [Message Batches API](https://platform.claude.com/docs/en/api/messages/batches/create?sdk_languages=java):

* Some networks might drop idle connections after a variable period of time, which can cause the request to fail or time out without receiving a response from Anthropic.
* Networks differ in reliability. The [Message Batches API](https://platform.claude.com/docs/en/api/messages/batches/create?sdk_languages=java) can help you manage the risk of network issues by allowing you to poll for results rather than requiring an uninterrupted network connection.

If you are building a direct API integration, setting a [TCP socket keep-alive](https://tldp.org/HOWTO/TCP-Keepalive-HOWTO/programming.html) can reduce the impact of idle connection timeouts on some networks.

The [Anthropic SDK](https://platform.claude.com/docs/en/cli-sdks-libraries/overview?sdk_languages=java) validates that your non-streaming Messages API requests are not expected to exceed a 10-minute timeout. It also sets a socket option for TCP keep-alive.

If you don’t need to process events incrementally, the SDK can consume the stream for you and return the complete `Message` object, identical to what a non-streaming call returns:

<CodeGroup exclude="shell:cURL">
  ```java Java
  import com.anthropic.client.AnthropicClient;
  import com.anthropic.client.okhttp.AnthropicOkHttpClient;
  import com.anthropic.helpers.MessageAccumulator;
  import com.anthropic.models.messages.ContentBlock;
  import com.anthropic.models.messages.Message;
  import com.anthropic.models.messages.MessageCreateParams;
  import com.anthropic.models.messages.Model;

  void main() {
      AnthropicClient client = AnthropicOkHttpClient.fromEnv();

      MessageCreateParams params = MessageCreateParams.builder()
          .model(Model.CLAUDE_SONNET_5)
          .maxTokens(128000L)
          .addUserMessage("Write a detailed analysis...")
          .build();

      MessageAccumulator accumulator = MessageAccumulator.create();
      try (var streamResponse = client.messages().createStreaming(params)) {
          streamResponse.stream().forEach(accumulator::accumulate);
      }

      Message message = accumulator.message();
      message.content().stream()
          .filter(ContentBlock::isText)
          .findFirst()
          .flatMap(ContentBlock::text)
          .ifPresent(textBlock -> IO.println(textBlock.text()));
  }
  ```
</CodeGroup>

See [Get the final message without handling events](https://platform.claude.com/docs/en/build-with-claude/streaming?sdk_languages=java#get-the-final-message-without-handling-events) for more details.

If a request can reach the server’s time limit, you can enable Resumable Messages, which are in beta. A request that reaches the limit then ends in a 200 response with `stop_reason: "server_timeout"` instead of a `timeout_error`. To enable them, see [Resumable Messages](https://platform.claude.com/docs/en/build-with-claude/resumption?sdk_languages=java). For the limit and the exceptions, see [Server timeout](https://platform.claude.com/docs/en/build-with-claude/resumption-requests?sdk_languages=java#server-timeout).

## Common validation errors

### Prefill not supported

Claude 4.6 and later models and [Claude Mythos Preview](https://anthropic.com/glasswing) do not support prefilling assistant messages. Sending a request with a prefilled last assistant message to any of these models returns a 400 `invalid_request_error`:

```json
{
  "type": "error",
  "error": {
    "type": "invalid_request_error",
    "message": "This model does not support assistant message prefill. The conversation must end with a user message."
  }
}
```

Use [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs?sdk_languages=java) on models that support it, system prompt instructions, or [`output_config.format`](https://platform.claude.com/docs/en/build-with-claude/structured-outputs?sdk_languages=java#usage) instead.

### Thinking blocks cannot be modified

If thinking blocks in the request don’t match what the API returned, the request can get a 400 `invalid_request_error`. The error message starts with the position of the offending block (for example, `messages.1.content.0`) and contains:

```text wrap
`thinking` or `redacted_thinking` blocks in the latest assistant message cannot be modified. These blocks must remain as they were in the original response.
```

With tool use, pass back every `thinking` and `redacted_thinking` block from the assistant turn exactly as received, including blocks whose `thinking` field is empty. If your application filters content blocks by type before resending, include both `thinking` and `redacted_thinking`. This is a different failure from the [prefix check](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks?sdk_languages=java#prefix-check), whose error says that a block is bound to a different conversation. Setting `prefix_mismatch_behavior` might not clear it. See the [fix for modified thinking blocks](https://platform.claude.com/docs/en/build-with-claude/thinking-troubleshooting?sdk_languages=java#error-thinking-blocks-modified) in Thinking troubleshooting.

### Extended thinking not supported

Claude 4.7 and later models don’t support extended thinking. Sending `thinking: {"type": "enabled"}` to any of these models returns a 400 `invalid_request_error`:

```text wrap
"thinking.type.enabled" is not supported for this model. Use "thinking.type.adaptive" and "output_config.effort" to control thinking behavior.
```

Use [adaptive thinking](https://platform.claude.com/docs/en/build-with-claude/thinking/adaptive?sdk_languages=java) instead. For the parameter mapping, see [Extended thinking migration](https://platform.claude.com/docs/en/build-with-claude/extended-thinking/migration?sdk_languages=java). To fix the error from its symptom, see [Extended thinking not supported](https://platform.claude.com/docs/en/build-with-claude/extended-thinking/troubleshooting?sdk_languages=java#extended-thinking-not-supported) in Extended thinking troubleshooting.

### Adaptive thinking not supported

Models that support only extended thinking (Claude 4.5 and earlier models) reject `thinking: {"type": "adaptive"}` with a 400 `invalid_request_error`:

```text wrap
adaptive thinking is not supported on this model
```

Use `thinking: {"type": "enabled", "budget_tokens": N}` on these models; see [Extended thinking](https://platform.claude.com/docs/en/build-with-claude/extended-thinking?sdk_languages=java) for the configuration and the [symptom-first fix for the adaptive thinking error](https://platform.claude.com/docs/en/build-with-claude/thinking-troubleshooting?sdk_languages=java#error-thinking-type-adaptive) in Thinking troubleshooting.

### Thinking cannot be disabled

Sending `thinking: {"type": "disabled"}` to a [model with thinking always on](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration?sdk_languages=java#thinking-types-by-model) returns a 400 `invalid_request_error`:

```text wrap
"thinking.type.disabled" is not supported for this model. Use "thinking.type.adaptive" and to minimize thinking, set "output_config.effort" to "low".
```

Omit the `thinking` field to use adaptive thinking. To reduce cost or latency, lower the [effort](https://platform.claude.com/docs/en/build-with-claude/effort?sdk_languages=java) level. If your goal is to hide the thinking text, always-on models already [omit it by default](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration?sdk_languages=java#display-defaults-by-model).

On [Claude Mythos Preview](https://anthropic.com/glasswing), the only always-on model that accepts extended thinking, the fix is the same, but the message reads:

```text wrap
"thinking.type.disabled" is not supported for this model. Thinking defaults to adaptive mode when not specified; use "thinking.type.enabled" with "budget_tokens" for extended thinking.
```

Claude Sonnet 5.5 also rejects `"disabled"`, with this message:

```text wrap
To turn thinking off on this model, send "thinking": {"type": "between_tools"} instead of {"type": "disabled"}. The model does not think before responding. The short updates it writes between tool calls come back as thinking blocks.
```

To turn off up-front thinking on Claude Sonnet 5.5, send `thinking: {"type": "between_tools"}` at `high` effort or below.

### Effort not supported while thinking is off

[Some models limit effort](https://platform.claude.com/docs/en/build-with-claude/thinking/turn-off/troubleshooting?sdk_languages=java#effort-too-high) when you turn thinking off with `"disabled"` or `"between_tools"`. Setting [effort](https://platform.claude.com/docs/en/build-with-claude/effort?sdk_languages=java) to `xhigh` or `max` then returns a 400 `invalid_request_error`:

```text wrap
output_config.effort 'xhigh' is not supported when thinking is disabled on this model. Use effort 'high' or below, or enable thinking.
```

On these models, [changing effort mid-conversation](https://platform.claude.com/docs/en/build-with-claude/thinking/turn-off/troubleshooting?sdk_languages=java#effort-changed-during-the-conversation) with thinking off also returns a 400 error. The error names the position of the message that set the new level:

```text wrap
messages.N: output_config.effort 'low' differs from the 'high' in effect before it; effort cannot change when thinking is disabled on this model. Use effort 'high', or enable thinking.
```

Both errors have the same fixes:

* **To keep thinking off:** Stay at one effort level, `high` or below.
* **To use higher effort or change it between turns:** Omit the `thinking` field or send `thinking: {"type": "adaptive"}`. Don’t send `"enabled"`, which these models reject.

### `between_tools` not supported

Sending `thinking: {"type": "between_tools"}` to any model other than Claude Sonnet 5.5 returns a 400 `invalid_request_error` whose message starts with:

```text wrap
"thinking.type.between_tools" is not supported for this model.
```

Omit the `thinking` field or send a [value that your model accepts](https://platform.claude.com/docs/en/build-with-claude/thinking/reference/configuration?sdk_languages=java#thinking-types-by-model). To minimize thinking on a model where it’s always on, set [effort](https://platform.claude.com/docs/en/build-with-claude/effort?sdk_languages=java) to `low`. If you’re moving to Claude Sonnet 5.6, see the [`between_tools` error](https://platform.claude.com/docs/en/build-with-claude/thinking/turn-off/troubleshooting?sdk_languages=java#between-tools-not-supported) in Turn off thinking troubleshooting.

### Forced tool use not supported

[Models that don’t support forced tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools?sdk_languages=java#forcing-tool-use) reject `tool_choice: {"type": "any"}` and `tool_choice: {"type": "tool", "name": "..."}`, including on the [token counting endpoint](https://platform.claude.com/docs/en/build-with-claude/token-counting?sdk_languages=java). The request returns a 400 `invalid_request_error`:

```text wrap
tool_choice: type "tool" and "any" are not supported for this model.
```

These models accept `auto` (the default) and `none`. To replace a forced call, use `auto` with the approach that fits your goal:

* **To steer Claude to a tool:** Ask for the tool in a `user` message, and check that Claude calls it.
* **To keep tool inputs schema-valid:** Use [strict tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use?sdk_languages=java).
* **To get the response itself in a fixed JSON shape:** Use [structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs?sdk_languages=java).

### Computer use tool version not supported

Sending a [computer use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool?sdk_languages=java) tool version that the model doesn’t accept returns a 400 error, even with that version’s beta header. For example, with Claude Opus 5.5 on the Claude API, the `invalid_request_error` message starts with:

```text wrap
'claude-opus-5-5' does not support tool types: computer_20251124.
```

Send a version that your model accepts:

* **The computer use toolset:** On a [model that supports it](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool?sdk_languages=java#feature-availability), replace `computer_20251124` or `computer_20250124` with `computer_toolset_20260801`. Then, make the other changes in [Migrate from `computer_20251124`](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool?sdk_languages=java#migrate-from-computer-20251124).
* **An earlier version:** Use the [earlier tool version](https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool?sdk_languages=java#earlier-tool-versions) listed for your model and platform, if there is one.

The Claude API returns the same message for any Anthropic-defined tool type that the model doesn’t support. The message lists the accepted types after `Did you mean one of`.

### Thinking block bound to a different conversation

This 400 `invalid_request_error` means a thinking block you sent back failed the [prefix check](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks?sdk_languages=java#prefix-check). Compare `system`, `tools`, and the messages before the block with what you sent when the model produced it. For which changes matter, see [What counts as a change](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks?sdk_languages=java#what-counts-as-an-edit). The error message starts with the position of the first failing block:

```text wrap
messages.{i}.content.{j}: Invalid `signature` in `thinking` block. The block is bound to a different conversation. Remove the block, or set `thinking.block_binding.prefix_mismatch_behavior` to "drop_block".
```

Resending the same history fails the same way. Fixing the code that made the edit doesn’t help this conversation if the edit is still in its history. To continue, do one of the following:

* Send the `thinking-binding-controls-2026-08-01` beta header and set `thinking.block_binding.prefix_mismatch_behavior` to `"drop_block"`, on the retry and on every later request in that conversation. On Claude Sonnet 5.5 and Claude Haiku 5.5, `block_binding` works only with `thinking: {"type": "adaptive"}`.
* Strip the block the error names and every `thinking` and `redacted_thinking` block after it, in that message and in every later message. Retry, and leave the stripped blocks out of later requests.

To stop new conversations from failing, [keep the history append-only](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks?sdk_languages=java#what-to-check). See the [fix for an invalid thinking block signature](https://platform.claude.com/docs/en/build-with-claude/thinking-troubleshooting?sdk_languages=java#error-thinking-block-signature) in Thinking troubleshooting.

Sending `thinking.block_binding` without the `thinking-binding-controls-2026-08-01` [beta header](https://platform.claude.com/docs/en/api/beta-headers?sdk_languages=java) returns a 400 `invalid_request_error` whose message ends in:

```text wrap
block_binding: Extra inputs are not permitted
```

Add the header, turn thinking on, or remove the field.

### Data retention required

Some [models require 30-day data retention](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention?sdk_languages=java#model-specific-data-retention-requirements). If your [legacy zero data retention (Legacy ZDR)](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention?sdk_languages=java#zero-data-retention-zdr-scope) arrangement doesn’t cover the one you call, the Claude API returns a 400 `invalid_request_error`:

```text wrap
In order to access this model, your organization or workspace must have data retention enabled.
```

For Claude Mythos models, the error is a 404 `not_found_error` instead. A 404 can also mean that you don’t have access to the model, so ask your account team to confirm your access before you turn on retention.

To use the model with data retention, call it from a [workspace with 30-day retention enabled](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention?sdk_languages=java#enable-30-day-retention-for-a-workspace). That setting covers the workspace’s requests to every model.

To keep zero data retention, do one of the following:

* Use [Enterprise Frontier Safeguards](https://platform.claude.com/docs/en/manage-claude/enterprise-frontier-safeguards/overview?sdk_languages=java), if your organization qualifies for it.
* For Claude Opus 5.6, check whether your organization can [become eligible under Legacy ZDR](https://platform.claude.com/docs/en/manage-claude/api-and-data-retention?sdk_languages=java#legacy-zdr-eligibility).
* Use a model that doesn’t require data retention, such as Claude Opus 5.5.

### Outbound web identity federation disabled (Claude Platform on AWS)

If every request to [Claude Platform on AWS](https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws?sdk_languages=java) returns `"Outbound web identity federation is disabled for your account"`, run `aws iam enable-outbound-web-identity-federation` once for each AWS account. See [Enable outbound web identity federation](https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws?sdk_languages=java#enable-outbound-web-identity-federation) for details.

## TLS handshake errors

The certificates for `api.anthropic.com`, `platform.claude.com`, and `claude.ai` are changing to P-384 keys. Most clients need no changes. Check now that your client or proxy supports P-384, and remove any leaf or intermediate certificate pins.

### Test for P-384 support

Request `https://code.claude.com/docs`, which uses P-384, with the same client, proxy, and TLS settings that you use for Claude. If the handshake fails with an error such as `wrong curve`, enable TLS 1.3 (recommended) or the P-384 curve (`secp384r1`). The Claude API will require TLS 1.3 in the future.

On a proxy or gateway, apply either fix to its outgoing connections. Keep your existing TLS versions and curves enabled, because turning them off can break connections.

## Next steps

<CardGroup cols={3}>
  <Card title="Thinking troubleshooting" icon="wrench" href="https://platform.claude.com/docs/en/build-with-claude/thinking-troubleshooting?sdk_languages=java">
    Fix empty or missing thinking blocks, cut-off answers, lost cache hits, and errors about thinking blocks.
  </Card>

  <Card title="Rate limits" icon="gauge" href="https://platform.claude.com/docs/en/api/rate-limits?sdk_languages=java">
    To mitigate misuse and manage capacity on the API, limits are in place on how much an organization can use the Claude API.
  </Card>

  <Card title="Handle errors" icon="code" href="https://platform.claude.com/docs/en/api/handle-errors?sdk_languages=java">
    Use the SDK to catch Claude API errors by error code, HTTP status, or connection failure and to handle an error that arrives in a stream.
  </Card>
</CardGroup>
