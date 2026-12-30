---
title: Tool runner (SDK)
url: https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner
description: Use the SDK's tool runner to handle the agentic loop, error wrapping, and type safety automatically.
featureMetadata:
  status: beta
  supportedModels:
    - claude-fable-5-2
    - claude-mythos-5-2
    - claude-fable-5-1
    - claude-mythos-5-1
    - claude-fable-5
    - claude-mythos-5
    - claude-mythos-preview
    - claude-opus-5-6
    - claude-opus-5-5
    - claude-opus-5
    - claude-sonnet-5-6
    - claude-sonnet-5-5
    - claude-sonnet-5
    - claude-haiku-5-5
    - claude-haiku-4-5-20251001
    - claude-opus-4-8
    - claude-opus-4-7
    - claude-opus-4-6
    - claude-sonnet-4-6
    - claude-opus-4-5-20251101
  supportedPlatforms:
    Claude API: beta
    Amazon Bedrock: beta
    Amazon Bedrock (bedrock-runtime): beta
    Claude Platform on AWS: beta
    Claude Models on Google Cloud (Anthropic managed): beta
    Claude Models on Google Cloud (Google managed): beta
    Microsoft Foundry: beta
---

The tool runner handles the agentic loop, error wrapping, and type safety so you don’t have to. When you need human-in-the-loop approval, custom logging, or conditional execution, use the [manual loop](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls?sdk_languages=java) instead.

Instead of manually handling tool calls, tool results, and conversation management, the tool runner automatically:

* Runs tools when Claude calls them
* Handles the request/response cycle
* Manages conversation state
* Provides type safety and validation

The tool runner is available in the [Python SDK](https://github.com/anthropics/anthropic-sdk-python/blob/main/tools.md), [TypeScript SDK](https://github.com/anthropics/anthropic-sdk-typescript/blob/main/helpers.md#tool-helpers), [C# SDK](https://github.com/anthropics/anthropic-sdk-csharp/blob/main/examples/ToolRunnerExample/Program.cs), [Go SDK](https://github.com/anthropics/anthropic-sdk-go/blob/main/tools.md), [Java SDK](https://github.com/anthropics/anthropic-sdk-java/blob/main/anthropic-java-example/src/main/java/com/anthropic/example/BetaToolRunnerRunnableToolExample.java), [PHP SDK](https://github.com/anthropics/anthropic-sdk-php/blob/main/examples/beta/beta_tool_runner.php), and [Ruby SDK](https://github.com/anthropics/anthropic-sdk-ruby/blob/main/helpers.md#3-auto-looping-tool-runner-beta).

## Basic usage

Define tools using the SDK helpers, then use the tool runner to run them.

Depending on the SDK’s tool signature, a tool returns its result as a string or as content blocks (text, image, or document blocks), so a tool can return multimodal results. A returned string becomes a single text content block. To return structured data, such as a JSON object or a number, encode it as a string first.

<Tabs exclude="shell">
  <Tab title="Java">
    Define each tool as a `BetaRunnableTool` that pairs an input class with a function that runs when Claude calls the tool. Annotate the input class with `@JsonClassDescription` for the tool description, and each public field with `@JsonPropertyDescription` for parameter descriptions. The SDK derives the JSON schema, tool name (snake-cased class name), and input parsing from the class, and marks the tool with `strict: true` ([strict tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use?sdk_languages=java)).

    The function receives the parsed input as an instance of that class and returns a `BetaToolResultBlockParam.Content`. To return text, wrap it with `BetaToolResultBlockParam.Content.ofString()`. Because the function is a lambda, it can use objects from your application, such as the `WeatherService` in the following example.

    ```java
    import com.anthropic.client.AnthropicClient;
    import com.anthropic.client.okhttp.AnthropicOkHttpClient;
    import com.anthropic.helpers.BetaRunnableTool;
    import com.anthropic.helpers.BetaToolRunner;
    import com.anthropic.models.beta.messages.BetaMessage;
    import com.anthropic.models.beta.messages.BetaToolResultBlockParam;
    import com.anthropic.models.beta.messages.MessageCreateParams;
    import com.anthropic.models.messages.Model;
    import com.fasterxml.jackson.annotation.JsonClassDescription;
    import com.fasterxml.jackson.annotation.JsonPropertyDescription;

    @JsonClassDescription("Get the current weather in a given location")
    static class GetWeather {
        @JsonPropertyDescription("The city and state, e.g. San Francisco, CA")
        public String location;

        @JsonPropertyDescription("Temperature unit, either 'celsius' or 'fahrenheit'")
        public String unit;
    }

    @JsonClassDescription("Add two numbers together")
    static class CalculateSum {
        @JsonPropertyDescription("First number")
        public double a;

        @JsonPropertyDescription("Second number")
        public double b;
    }

    // Stands in for a class your application already has,
    // such as a database client or an API wrapper.
    static class WeatherService {
        String currentWeather(String location, String unit) {
            return "{\"temperature\": \"20°C\", \"condition\": \"Sunny\"}";
        }
    }

    void main() {
        AnthropicClient client = AnthropicOkHttpClient.fromEnv();
        WeatherService weatherService = new WeatherService();

        // The lambda can use weatherService.
        BetaRunnableTool getWeather = BetaRunnableTool.of(
            GetWeather.class,
            input -> BetaToolResultBlockParam.Content.ofString(
                weatherService.currentWeather(input.location, input.unit)));

        BetaRunnableTool calculateSum = BetaRunnableTool.of(
            CalculateSum.class,
            input -> BetaToolResultBlockParam.Content.ofString(
                String.valueOf(input.a + input.b)));

        BetaToolRunner runner = client.beta()
            .messages()
            .toolRunner(MessageCreateParams.builder()
                .model(Model.CLAUDE_OPUS_5_6)
                .maxTokens(1024)
                .addUserMessage("What's the weather like in Paris? Also, what's 15 + 27?")
                .addTool(getWeather)
                .addTool(calculateSum)
                .build());

        for (BetaMessage message : runner) {
            IO.println(message);
        }
    }
    ```

    The class name `CalculateSum` becomes the tool name `calculate_sum`, and the SDK generates a JSON schema from the annotated fields:

    ```json
    {
      "name": "calculate_sum",
      "description": "Add two numbers together",
      "input_schema": {
        "type": "object",
        "properties": {
          "a": { "description": "First number", "type": "number" },
          "b": { "description": "Second number", "type": "number" }
        },
        "required": ["a", "b"],
        "additionalProperties": false
      },
      "strict": true
    }
    ```
  </Tab>
</Tabs>

The tool runner doesn’t support [async tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools?sdk_languages=java), a Messages API feature that lets Claude keep working while a slow tool runs. The feature is unrelated to async functions in your code, such as a tool function that you define as async. With the tool runner, Claude waits for each tool’s result. The runner answers a call to the feature’s [wait tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/make-tool-calls-async?sdk_languages=java#declare-the-wait-tool) with its error for an unknown tool, such as `Error: Tool 'wait' not found`. A tool function also can’t return a result that says that the tool is still running. To use async tools, write the loop yourself as in [Build an async tool loop](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tool-loop?sdk_languages=java).

## Iterating over the tool runner

The tool runner is an iterable that yields messages from Claude. On each iteration, the runner checks whether Claude requested a tool use. If so, it runs the tool and sends the result back to Claude automatically, then yields the next message from Claude to continue your loop.

You can end the loop at any iteration with a `break` statement. The runner loops until Claude returns a message without a tool use, or until it reaches `.maxIterations()` (java: `.maxIterations()`) if you set it.

If you don’t need intermediate messages, you can get the final message directly:

<Tabs exclude="shell">
  <Tab title="Java">
    The Java SDK has no `until_done()` shortcut. Iterate to exhaustion and keep the last message.

    ```java
    AnthropicClient client = AnthropicOkHttpClient.fromEnv();

    BetaToolRunner runner = client.beta()
        .messages()
        .toolRunner(MessageCreateParams.builder()
            .model(Model.CLAUDE_OPUS_5_6)
            .maxTokens(1024)
            .addUserMessage("What's the weather like in Paris? Also, what's 15 + 27?")
            .addTool(getWeather)
            .addTool(calculateSum)
            .build());

    BetaMessage finalMessage = null;
    for (BetaMessage message : runner) {
        finalMessage = message;
    }
    for (BetaContentBlock block : finalMessage.content()) {
        block.text().ifPresent(textBlock -> IO.println(textBlock.text()));
    }
    ```
  </Tab>
</Tabs>

## Advanced usage

Within the loop, you can read each response message and modify the runner’s state before the next API call. Each iteration follows this lifecycle:

1. The runner sends a request to the Messages API with its current state.

2. The runner yields the response message to your loop body.

3. Your loop body runs. You can read the message and optionally modify the runner’s state.

4. When your loop body returns, the runner checks whether you modified its message history.

   * **If you did not modify message history:** If the message contains tool calls, the runner appends the assistant message and the tool results, then continues. If there are no tool calls, the loop exits.
   * **If you modified message history:** The runner skips its automatic append and uses your state unchanged. See [Taking over message history](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner?sdk_languages=java#taking-over-message-history).

```mermaid
sequenceDiagram
  accTitle: The tool runner loop
  accDescr: In each iteration, the tool runner sends a request with the current state to the Messages API. It receives the response message and yields it to your code. Your loop body runs, then the tool runner resumes. If the message history is unchanged and there are tool calls, it appends the assistant message and the tool results and continues. If there are none, it exits the loop. If the message history changed, it uses your state unchanged.
  participant U as Your code
  participant TR as ToolRunner
  participant API as Messages API

  loop For each iteration
    TR->>API: Send request with current state
    API-->>TR: Response message
    TR-->>U: Yield message
    note over U: Your loop body runs
    U->>TR: Resume
    alt Message history unchanged
      TR->>TR: If tool calls, append assistant<br/>message + tool results and continue.<br/>If none, exit the loop
    else Message history changed
      TR->>TR: Use your state unchanged
    end
  end
```

### When output doesn’t match its schema

In rare cases, a response might not match your schema. On models later than Claude 5.5, a stop reason can tell you when. At that stop reason, the runner exits the loop, unless your code changes the messages in that turn. With a JSON output format, it can raise a parse error instead. Check the final message for the stop reason `schema_enforcement_failed`. To retry, start a new runner without that turn. To learn more, see [Troubleshooting structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting?sdk_languages=java#schema-enforcement-failed).

The runner doesn’t run the tool calls of the failed turn, except in these cases:

* SDK versions released before August 26, 2026, can run them, even an unfinished call. Use the [latest version of your SDK](https://platform.claude.com/docs/en/cli-sdks-libraries/overview?sdk_languages=java#latest-versions).
* In Python and TypeScript, `generate_tool_call_response()` runs them. Call it only when the stop reason is `tool_use`.
* In TypeScript and PHP, the runner runs them if you add the turn as the last message with `pushMessages()` or `setMessagesParams()`. Leave that turn out.
* In Python and TypeScript, a complete call can run before the turn stops if you turn on `run_tools_eagerly`. Leave it off for tools with side effects.

If you run a call in your own code, first check that the stop reason is `tool_use`.

Where [message threads](https://platform.claude.com/docs/en/build-with-claude/message-threads?sdk_languages=java) are available, the runner uses one by default. In this rare case, some streams there end with an API error. See [After output that doesn’t match](https://platform.claude.com/docs/en/build-with-claude/message-threads?sdk_languages=java#after-output-that-does-not-match) in Message threads. To run without a thread, see [Other helper methods](https://platform.claude.com/docs/en/build-with-claude/message-threads?sdk_languages=java#sdk-helper-more) on the same page.

### Taking over message history

By default, the runner manages conversation state for you: after each tool-call turn, it appends the assistant message and any tool results to its own message history. You take over message history when you want to retry a turn (discard the response and resend), inject a follow-up message, or build the tool result yourself.

You take over by modifying the runner’s messages from inside the loop body. The exact method depends on the SDK. See the per-language tabs that follow.

When you take over for an iteration, the runner does not append the assistant message or tool results from that turn. You become responsible for keeping the conversation valid. Append the assistant message and a tool result yourself if you want the turn to count. Modify state only conditionally, so that the loop can still exit when there are no tool calls. To bound the loop, pass `.maxIterations()` (java: `.maxIterations()`).

<Tabs exclude="shell">
  <Tab title="Java">
    Use `runner.params()` to read the current parameters and `runner.setNextParams()` to replace them for the next iteration. When you call `setNextParams()` inside the loop, the runner skips its automatic append. The just-yielded message is discarded, and the next iteration sends your new parameters unchanged.

    The following example retries a turn that hit the token limit by doubling `max_tokens`. Mutating only on the `max_tokens` branch keeps the loop converging: turns that complete normally fall through, and the runner auto-appends and exits when there are no more tool calls.

    ```java
    BetaToolRunner runner = client.beta()
        .messages()
        .toolRunner(ToolRunnerCreateParams.builder()
            .initialMessageParams(MessageCreateParams.builder()
                .model(Model.CLAUDE_OPUS_5_6)
                .maxTokens(1024)
                .addUserMessage("Give me a detailed weather report for every major US city.")
                .addTool(getWeather)
                .build())
            .maxIterations(10L)
            .build());

    long ceiling = 8192;

    for (BetaMessage message : runner) {
        if (BetaStopReason.MAX_TOKENS.equals(message.stopReason().orElse(null))) {
            long current = runner.params().maxTokens();
            if (current >= ceiling) {
                IO.println("Hit ceiling (" + ceiling + "), accepting truncated response.");
                break;
            }
            long doubled = Math.min(current * 2, ceiling);
            IO.println("Response truncated at " + current + " tokens, retrying with " + doubled + ".");

            // Calling setNextParams() flags this turn as user-managed: the runner
            // does NOT auto-append the truncated message, so the next iteration
            // re-sends the same conversation prefix with the larger budget.
            runner.setNextParams(runner.params().toBuilder()
                .maxTokens(doubled)
                .build());
        }
        // No mutation on a normal turn: the runner auto-appends and continues.
    }
    ```
  </Tab>
</Tabs>

### Changing the request mid-loop

During the loop, you can change the output token limit. Depending on your SDK, you can also [append messages or retry a turn](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner?sdk_languages=java#taking-over-message-history) and [edit a tool result](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner?sdk_languages=java#modifying-tool-results) before it’s first sent. To shorten the history, [compact the conversation](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner?sdk_languages=java#automatic-context-management).

On models that support [mid-conversation system messages and tool changes](https://platform.claude.com/docs/en/build-with-claude/mid-conversation-system-messages?sdk_languages=java), you can also do the following:

* **Change instructions:** [Take over the message history](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner?sdk_languages=java#taking-over-message-history) and [append a system message](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/change-tools-or-instructions?sdk_languages=java#new-instructions) after the turn’s tool results.
* **Add or remove tools:** Call the runner’s `addTool()` (java: `addTool()`) or `removeTool()` (java: `removeTool()`) helper. Both need a runner created with the `inline-tools-2026-09-15` beta, on a [platform that accepts it](https://platform.claude.com/docs/en/build-with-claude/mid-conversation-system-messages?sdk_languages=java#mid-conversation-tool-changes).

Avoid editing what the runner already sent. An edit can fail for two reasons:

* **Message threads:** The runner uses a [message thread](https://platform.claude.com/docs/en/build-with-claude/message-threads?sdk_languages=java) by default where threads are available. On a thread, you can’t edit the system prompt, the tools, or the [fixed parameters](https://platform.claude.com/docs/en/build-with-claude/message-threads?sdk_languages=java#what-to-send). To lift this limit, [create the runner without a thread](https://platform.claude.com/docs/en/build-with-claude/message-threads?sdk_languages=java#sdk-helper-more).
* **Preserved thinking:** On [models with preserved thinking](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks?sdk_languages=java#outcomes), editing the system prompt, the tools, or an earlier message invalidates the thinking blocks after it. The next request can get a 400 error, even if you didn’t ask for thinking.

### Compacting long conversations

The tool runner supports two kinds of compaction. [Choose how to compact](https://platform.claude.com/docs/en/build-with-claude/compaction?sdk_languages=java#choose-how-to-compact) compares them.

* [Compaction at a token threshold](https://platform.claude.com/docs/en/build-with-claude/compaction-threshold?sdk_languages=java): when the conversation reaches a token threshold that you can set, the API summarizes it. The runner automatically sends the summary back on its later requests, so the task can continue beyond the context window. Add an entry of type [`compact_20260112`](https://platform.claude.com/docs/en/api/beta/messages?sdk_languages=java#beta_compact_20260112_edit) to the `edits` array of the runner’s [`context_management`](https://platform.claude.com/docs/en/api/beta/messages/create?sdk_languages=java#create.context_management) request parameter. Create the runner with the `compact-2026-01-12` beta, because the runner doesn’t add it.
* [Compaction on demand](https://platform.claude.com/docs/en/build-with-claude/compaction-on-demand?sdk_languages=java): you choose when to compact. Call the runner’s `compactBeforeNextTurn()` (typescript, java, php: `compactBeforeNextTurn()`) helper, and the runner compacts before its next turn. [Compact in a loop](https://platform.claude.com/docs/en/build-with-claude/compaction-on-demand?sdk_languages=java#compact-in-a-loop) shows the call and names the beta header that it needs.

A runner can’t compact on demand while its `context_management` holds a `compact_20260112` entry, so use one kind on a runner.

### Debugging tool execution

When a tool throws an exception, the tool runner catches it and returns the error to Claude as a tool result with `is_error: true`. The tool result carries the exception’s message (in Python, its type and message), not the full stack trace.

What the SDK logs is language-specific. The Python SDK logs the full exception, including its stack trace, through the standard `logging` module whenever a tool raises an unhandled exception. The Python, TypeScript, and Java SDKs read the `ANTHROPIC_LOG` environment variable to turn on the SDK’s logging, which includes request and response detail:

```bash
# Log at info level
export ANTHROPIC_LOG=info

# Log at debug level for more verbose output
export ANTHROPIC_LOG=debug
```

The Go, Ruby, C#, and PHP SDKs don’t read `ANTHROPIC_LOG`. Outside Python, no SDK logs a failed tool: to see why a tool failed, catch and log the exception inside the tool function before returning or rethrowing it.

### Intercepting tool errors

By default, the tool runner passes tool errors back to Claude, which can then respond appropriately. However, you might want to detect errors and handle them differently, for example, to stop execution early or implement custom error handling.

<Tabs exclude="shell">
  <Tab title="Java">
    Intercepting tool errors before they’re sent to Claude is not currently supported in the Java SDK. The runner catches any exception thrown from a tool’s function and converts it into a tool result with `is_error: true` automatically. To control the error content, catch the exception inside the function and return your own content.
  </Tab>
</Tabs>

### Modifying tool results

You can modify tool results before they’re sent back to Claude. This is useful for adding metadata such as `cache_control` to enable [prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching?sdk_languages=java) on tool results, or for transforming the tool output.

<Tabs exclude="shell">
  <Tab title="Java">
    To set `cache_control` on a tool result, build the returned `BetaToolResultBlockParam.Content` with `ofBlocks()` instead of `ofString()` and set `cacheControl` on the inner text block. The runner does not currently support setting `cache_control` on the outer `tool_result` block.

    ```java
    @JsonClassDescription("Search documents for relevant information")
    static class SearchDocuments {
        @JsonPropertyDescription("Search query")
        public String query;
    }

    BetaRunnableTool searchDocuments = BetaRunnableTool.of(SearchDocuments.class, input -> {
        String largeResult = "..."; // a long document worth caching
        return BetaToolResultBlockParam.Content.ofBlocks(List.of(
            BetaToolResultBlockParam.Content.Block.ofText(
                BetaTextBlockParam.builder()
                    .text(largeResult)
                    .cacheControl(BetaCacheControlEphemeral.builder().build())
                    .build())));
    });

    void main() {
        AnthropicClient client = AnthropicOkHttpClient.fromEnv();

        BetaToolRunner runner = client.beta()
            .messages()
            .toolRunner(MessageCreateParams.builder()
                .model(Model.CLAUDE_OPUS_5_6)
                .maxTokens(1024)
                .addUserMessage("Search for information about the climate of San Francisco")
                .addTool(searchDocuments)
                .build());

        for (BetaMessage message : runner) {
            IO.println(message);
        }
    }
    ```
  </Tab>
</Tabs>

<Tip>
  Adding `cache_control` to tool results is particularly useful when tools return large amounts of data (such as document search results) that you want to cache for subsequent API calls. See [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching?sdk_languages=java) for more details on caching strategies.
</Tip>

## Streaming

Enable streaming to process each turn’s response incrementally. Each iteration yields a stream object that you can iterate for events.

<Tabs exclude="shell">
  <Tab title="Java">
    Call `runner.streaming()` to get a stream for each turn. Close each `StreamResponse` after use.

    ```java
    void main() {
        AnthropicClient client = AnthropicOkHttpClient.fromEnv();

        BetaToolRunner runner = client.beta()
            .messages()
            .toolRunner(MessageCreateParams.builder()
                .model(Model.CLAUDE_OPUS_5_6)
                .maxTokens(1024)
                .addUserMessage("What is 15 + 27?")
                .addTool(calculateSum)
                .build());

        for (StreamResponse<BetaRawMessageStreamEvent> stream : runner.streaming()) {
            try (stream) {
                stream.stream().forEach(event -> IO.println("event: " + event));
            }
        }
    }
    ```
  </Tab>
</Tabs>

## Next steps

<CardGroup cols={2}>
  <Card title="Strict tool use" icon="check" href="https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use?sdk_languages=java">
    Enforce JSON Schema compliance on Claude’s tool inputs.
  </Card>

  <Card title="Handle tool calls" icon="arrows-left-right" href="https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls?sdk_languages=java">
    Parse `tool_use` blocks, format `tool_result` responses, and handle errors with `is_error`.
  </Card>

  <Card title="Parallel tool use" icon="grid" href="https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use?sdk_languages=java">
    Enable, format, and disable parallel tool calls, with message-history guidance and troubleshooting.
  </Card>

  <Card title="Define tools" icon="hammer" href="https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools?sdk_languages=java">
    Specify tool schemas, write effective descriptions, and control when Claude calls your tools.
  </Card>
</CardGroup>

## Availability

Tool runner is in beta on every model.

### API support

* **[Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview?sdk_languages=java)**: The Python, TypeScript and Go SDKs have a session tool runner that runs your tools for a session’s custom tool calls. The session itself runs the agent loop.

#### Claude API, [Claude Platform on AWS](https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws?sdk_languages=java)

| API | Status | Models |
| ----- | ----- | ----- |
| [Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages?sdk_languages=java) | Beta | [All models](https://platform.claude.com/docs/en/models/overview?sdk_languages=java) |
| [Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview?sdk_languages=java) | Beta | All models |

#### [Amazon Bedrock](https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock?sdk_languages=java), [Amazon Bedrock (bedrock-runtime)](https://platform.claude.com/docs/en/build-with-claude/claude-on-amazon-bedrock-legacy?sdk_languages=java), [Claude Models on Google Cloud (Anthropic managed)](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/anthropic-managed?sdk_languages=java), [Claude Models on Google Cloud (Google managed)](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed?sdk_languages=java), [Microsoft Foundry](https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry?sdk_languages=java)

| API | Status | Models |
| ----- | ----- | ----- |
| [Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages?sdk_languages=java) | Beta | All models |
