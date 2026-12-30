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

The tool runner handles the agentic loop, error wrapping, and type safety so you don’t have to. When you need human-in-the-loop approval, custom logging, or conditional execution, use the [manual loop](https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls?sdk_languages=python) instead.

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
  <Tab title="Python">
    Use the `@beta_tool` decorator to define tools with type hints and docstrings.

    <Note>
      If you’re using the async client, replace `@beta_tool` with `@beta_async_tool` and define the function with `async def`.
    </Note>

    ```python
    import json
    from anthropic import Anthropic, beta_tool

    client = Anthropic()


    @beta_tool
    def get_weather(location: str, unit: str = "fahrenheit") -> str:
        """Get the current weather in a given location.

        Args:
            location: The city and state, e.g. San Francisco, CA
            unit: Temperature unit, either 'celsius' or 'fahrenheit'
        """
        return json.dumps({"temperature": "20°C", "condition": "Sunny"})


    @beta_tool
    def calculate_sum(a: int, b: int) -> str:
        """Add two numbers together.

        Args:
            a: First number
            b: Second number
        """
        return str(a + b)


    runner = client.beta.messages.tool_runner(
        model="claude-opus-5-6",
        max_tokens=1024,
        tools=[get_weather, calculate_sum],
        messages=[
            {
                "role": "user",
                "content": "What's the weather like in Paris? Also, what's 15 + 27?",
            }
        ],
    )
    for message in runner:
        print(message)
    ```

    The `@beta_tool` decorator inspects the function arguments and docstring to derive the JSON schema for you.
  </Tab>
</Tabs>

The tool runner doesn’t support [async tools](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tools?sdk_languages=python), a Messages API feature that lets Claude keep working while a slow tool runs. The feature is unrelated to async functions in your code, such as a tool function that you define as async. With the tool runner, Claude waits for each tool’s result. The runner answers a call to the feature’s [wait tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/make-tool-calls-async?sdk_languages=python#declare-the-wait-tool) with its error for an unknown tool, such as `Error: Tool 'wait' not found`. A tool function also can’t return a result that says that the tool is still running. To use async tools, write the loop yourself as in [Build an async tool loop](https://platform.claude.com/docs/en/agents-and-tools/tool-use/async-tool-loop?sdk_languages=python).

## Iterating over the tool runner

The tool runner is an iterable that yields messages from Claude. On each iteration, the runner checks whether Claude requested a tool use. If so, it runs the tool and sends the result back to Claude automatically, then yields the next message from Claude to continue your loop.

You can end the loop at any iteration with a `break` statement. The runner loops until Claude returns a message without a tool use, or until it reaches `max_iterations` if you set it.

If you don’t need intermediate messages, you can get the final message directly:

<Tabs exclude="shell">
  <Tab title="Python">
    Use `runner.until_done()` to get the final message.

    ```python
    client = anthropic.Anthropic()
    # ...
    runner = client.beta.messages.tool_runner(
        model="claude-opus-5-6",
        max_tokens=1024,
        tools=[get_weather, calculate_sum],
        messages=[
            {
                "role": "user",
                "content": "What's the weather like in Paris? Also, what's 15 + 27?",
            }
        ],
    )
    final_message = runner.until_done()
    for block in final_message.content:
        if block.type == "text":
            print(block.text)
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
   * **If you modified message history:** The runner skips its automatic append and uses your state unchanged. See [Taking over message history](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner?sdk_languages=python#taking-over-message-history).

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

In rare cases, a response might not match your schema. On models later than Claude 5.5, a stop reason can tell you when. At that stop reason, the runner exits the loop, unless your code changes the messages in that turn. With a JSON output format, it can raise a parse error instead. Check the final message for the stop reason `schema_enforcement_failed`. To retry, start a new runner without that turn. To learn more, see [Troubleshooting structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting?sdk_languages=python#schema-enforcement-failed).

The runner doesn’t run the tool calls of the failed turn, except in these cases:

* SDK versions released before August 26, 2026, can run them, even an unfinished call. Use the [latest version of your SDK](https://platform.claude.com/docs/en/cli-sdks-libraries/overview?sdk_languages=python#latest-versions).
* In Python and TypeScript, `generate_tool_call_response()` runs them. Call it only when the stop reason is `tool_use`.
* In TypeScript and PHP, the runner runs them if you add the turn as the last message with `pushMessages()` or `setMessagesParams()`. Leave that turn out.
* In Python and TypeScript, a complete call can run before the turn stops if you turn on `run_tools_eagerly`. Leave it off for tools with side effects.

If you run a call in your own code, first check that the stop reason is `tool_use`.

Where [message threads](https://platform.claude.com/docs/en/build-with-claude/message-threads?sdk_languages=python) are available, the runner uses one by default. In this rare case, some streams there end with an API error. See [After output that doesn’t match](https://platform.claude.com/docs/en/build-with-claude/message-threads?sdk_languages=python#after-output-that-does-not-match) in Message threads. To run without a thread, see [Other helper methods](https://platform.claude.com/docs/en/build-with-claude/message-threads?sdk_languages=python#sdk-helper-more) on the same page.

### Taking over message history

By default, the runner manages conversation state for you: after each tool-call turn, it appends the assistant message and any tool results to its own message history. You take over message history when you want to retry a turn (discard the response and resend), inject a follow-up message, or build the tool result yourself.

You take over by modifying the runner’s messages from inside the loop body. The exact method depends on the SDK. See the per-language tabs that follow.

When you take over for an iteration, the runner does not append the assistant message or tool results from that turn. You become responsible for keeping the conversation valid. Append the assistant message and a tool result yourself if you want the turn to count. Modify state only conditionally, so that the loop can still exit when there are no tool calls. To bound the loop, pass `max_iterations`.

<Tabs exclude="shell">
  <Tab title="Python">
    Use `generate_tool_call_response()` to inspect or compute the tool result. Calling `append_messages()` inside the loop tells the runner you’re managing history yourself, so include the assistant message and tool result in what you append.

    ```python
    runner = client.beta.messages.tool_runner(
        model="claude-opus-5-6",
        max_tokens=1024,
        max_iterations=10,
        tools=[get_weather],
        messages=[{"role": "user", "content": "What's the weather in San Francisco?"}],
    )

    for message in runner:
        if message.stop_reason != "tool_use":
            continue

        tool_response = runner.generate_tool_call_response()
        if tool_response is not None:
            # append_messages() flags state as modified, so the runner skips its
            # automatic append for this iteration. Append the assistant message and
            # tool result yourself, plus any follow-up.
            runner.append_messages(
                message,
                tool_response,
                {"role": "user", "content": "Please be concise."},
            )
        # When there's no tool call, leave state untouched so the loop exits.
    ```

    To change request parameters such as `max_tokens` without taking over message history, use `set_messages_params()`. The runner still appends the assistant message and tool result automatically.

    ```python
    for message in runner:
        runner.set_messages_params(lambda params: {**params, "max_tokens": 2048})
    ```
  </Tab>
</Tabs>

### Changing the request mid-loop

During the loop, you can change the output token limit. Depending on your SDK, you can also [append messages or retry a turn](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner?sdk_languages=python#taking-over-message-history) and [edit a tool result](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner?sdk_languages=python#modifying-tool-results) before it’s first sent. To shorten the history, [compact the conversation](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner?sdk_languages=python#automatic-context-management).

On models that support [mid-conversation system messages and tool changes](https://platform.claude.com/docs/en/build-with-claude/mid-conversation-system-messages?sdk_languages=python), you can also do the following:

* **Change instructions:** [Take over the message history](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-runner?sdk_languages=python#taking-over-message-history) and [append a system message](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/change-tools-or-instructions?sdk_languages=python#new-instructions) after the turn’s tool results.
* **Add or remove tools:** Call the runner’s `add_tools()` or `remove_tools()` helper. Both need a runner created with the `inline-tools-2026-09-15` beta, on a [platform that accepts it](https://platform.claude.com/docs/en/build-with-claude/mid-conversation-system-messages?sdk_languages=python#mid-conversation-tool-changes).

Avoid editing what the runner already sent. An edit can fail for two reasons:

* **Message threads:** The runner uses a [message thread](https://platform.claude.com/docs/en/build-with-claude/message-threads?sdk_languages=python) by default where threads are available. On a thread, you can’t edit the system prompt, the tools, or the [fixed parameters](https://platform.claude.com/docs/en/build-with-claude/message-threads?sdk_languages=python#what-to-send). To lift this limit, [create the runner without a thread](https://platform.claude.com/docs/en/build-with-claude/message-threads?sdk_languages=python#sdk-helper-more).
* **Preserved thinking:** On [models with preserved thinking](https://platform.claude.com/docs/en/build-with-claude/preserved-thinking/prefix-checks?sdk_languages=python#outcomes), editing the system prompt, the tools, or an earlier message invalidates the thinking blocks after it. The next request can get a 400 error, even if you didn’t ask for thinking.

### Compacting long conversations

The tool runner supports two kinds of compaction. [Choose how to compact](https://platform.claude.com/docs/en/build-with-claude/compaction?sdk_languages=python#choose-how-to-compact) compares them.

* [Compaction at a token threshold](https://platform.claude.com/docs/en/build-with-claude/compaction-threshold?sdk_languages=python): when the conversation reaches a token threshold that you can set, the API summarizes it. The runner automatically sends the summary back on its later requests, so the task can continue beyond the context window. Add an entry of type [`compact_20260112`](https://platform.claude.com/docs/en/api/beta/messages?sdk_languages=python#beta_compact_20260112_edit) to the `edits` array of the runner’s [`context_management`](https://platform.claude.com/docs/en/api/beta/messages/create?sdk_languages=python#create.context_management) request parameter. Create the runner with the `compact-2026-01-12` beta, because the runner doesn’t add it.
* [Compaction on demand](https://platform.claude.com/docs/en/build-with-claude/compaction-on-demand?sdk_languages=python): you choose when to compact. Call the runner’s `compact_before_next_turn()` helper, and the runner compacts before its next turn. [Compact in a loop](https://platform.claude.com/docs/en/build-with-claude/compaction-on-demand?sdk_languages=python#compact-in-a-loop) shows the call and names the beta header that it needs.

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
  <Tab title="Python">
    ```python
    client = anthropic.Anthropic()
    # ...
    runner = client.beta.messages.tool_runner(
        model="claude-opus-5-6",
        max_tokens=1024,
        tools=[my_tool],
        messages=[{"role": "user", "content": "Run my_tool with the query 'hello'."}],
    )

    for message in runner:
        tool_response = None
        if message.stop_reason == "tool_use":
            tool_response = runner.generate_tool_call_response()

        if tool_response is not None:
            # tool_response is a dict: {"role": "user", "content": [...]}
            # Check if any tool result has an error
            for block in tool_response["content"]:
                if block.get("is_error"):
                    # Option 1: Raise an exception to stop the loop
                    raise RuntimeError(f"Tool failed: {json.dumps(block['content'])}")

                    # Option 2: Log and continue (let Claude handle it)
                    # logger.error(f"Tool error: {json.dumps(block['content'])}")

        # Process the message normally
        print(message.content)
    ```

    <Note>
      Call `runner.generate_tool_call_response()` in the loop to get the tool results and check them for errors before the runner sends them to Claude.
    </Note>
  </Tab>
</Tabs>

### Modifying tool results

You can modify tool results before they’re sent back to Claude. This is useful for adding metadata such as `cache_control` to enable [prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching?sdk_languages=python) on tool results, or for transforming the tool output.

<Tabs exclude="shell">
  <Tab title="Python">
    ```python
    client = anthropic.Anthropic()
    # ...
    runner = client.beta.messages.tool_runner(
        model="claude-opus-5-6",
        max_tokens=1024,
        tools=[search_documents],
        messages=[
            {
                "role": "user",
                "content": "Search for information about the climate of San Francisco",
            }
        ],
    )

    for message in runner:
        tool_response = None
        if message.stop_reason == "tool_use":
            tool_response = runner.generate_tool_call_response()

        if tool_response is not None:
            # tool_response is a dict: {"role": "user", "content": [...]}
            # Modify the tool result to add cache control
            for block in tool_response["content"]:
                if block["type"] == "tool_result":
                    # Add cache_control to cache this tool result
                    block["cache_control"] = {"type": "ephemeral"}

            # Append the modified response (this prevents auto-append of the original)
            runner.append_messages(message, tool_response)

        print(message.content)
    ```

    <Note>
      Call `runner.generate_tool_call_response()` to get the tool result, modify it, and pass it to `runner.append_messages()` so the runner does not append the original.
    </Note>
  </Tab>
</Tabs>

<Tip>
  Adding `cache_control` to tool results is particularly useful when tools return large amounts of data (such as document search results) that you want to cache for subsequent API calls. See [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching?sdk_languages=python) for more details on caching strategies.
</Tip>

## Streaming

Enable streaming to process each turn’s response incrementally. Each iteration yields a stream object that you can iterate for events.

<Tabs exclude="shell">
  <Tab title="Python">
    Set `stream=True` and use `get_final_message()` to get the accumulated message.

    ```python
    client = anthropic.Anthropic()
    # ...
    runner = client.beta.messages.tool_runner(
        model="claude-opus-5-6",
        max_tokens=1024,
        tools=[calculate_sum],
        messages=[{"role": "user", "content": "What is 15 + 27?"}],
        stream=True,
    )

    # When streaming, the runner returns BetaMessageStream
    for message_stream in runner:
        for event in message_stream:
            print("event:", event)
        print("message:", message_stream.get_final_message())

    print(runner.until_done())
    ```
  </Tab>
</Tabs>

## Next steps

<CardGroup cols={2}>
  <Card title="Strict tool use" icon="check" href="https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use?sdk_languages=python">
    Enforce JSON Schema compliance on Claude’s tool inputs.
  </Card>

  <Card title="Handle tool calls" icon="arrows-left-right" href="https://platform.claude.com/docs/en/agents-and-tools/tool-use/handle-tool-calls?sdk_languages=python">
    Parse `tool_use` blocks, format `tool_result` responses, and handle errors with `is_error`.
  </Card>

  <Card title="Parallel tool use" icon="grid" href="https://platform.claude.com/docs/en/agents-and-tools/tool-use/parallel-tool-use?sdk_languages=python">
    Enable, format, and disable parallel tool calls, with message-history guidance and troubleshooting.
  </Card>

  <Card title="Define tools" icon="hammer" href="https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools?sdk_languages=python">
    Specify tool schemas, write effective descriptions, and control when Claude calls your tools.
  </Card>
</CardGroup>

## Availability

Tool runner is in beta on every model.

### API support

* **[Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview?sdk_languages=python)**: The Python, TypeScript and Go SDKs have a session tool runner that runs your tools for a session’s custom tool calls. The session itself runs the agent loop.

#### Claude API, [Claude Platform on AWS](https://platform.claude.com/docs/en/build-with-claude/claude-platform-on-aws?sdk_languages=python)

| API | Status | Models |
| ----- | ----- | ----- |
| [Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages?sdk_languages=python) | Beta | [All models](https://platform.claude.com/docs/en/models/overview?sdk_languages=python) |
| [Managed Agents](https://platform.claude.com/docs/en/managed-agents/overview?sdk_languages=python) | Beta | All models |

#### [Amazon Bedrock](https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock?sdk_languages=python), [Amazon Bedrock (bedrock-runtime)](https://platform.claude.com/docs/en/build-with-claude/claude-on-amazon-bedrock-legacy?sdk_languages=python), [Claude Models on Google Cloud (Anthropic managed)](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/anthropic-managed?sdk_languages=python), [Claude Models on Google Cloud (Google managed)](https://platform.claude.com/docs/en/build-with-claude/claude-models-on-google-cloud/google-managed?sdk_languages=python), [Microsoft Foundry](https://platform.claude.com/docs/en/build-with-claude/claude-in-microsoft-foundry?sdk_languages=python)

| API | Status | Models |
| ----- | ----- | ----- |
| [Messages API](https://platform.claude.com/docs/en/build-with-claude/working-with-messages?sdk_languages=python) | Beta | All models |
